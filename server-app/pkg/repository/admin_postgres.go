package repository

import (
	//middlewareConstant "main-server/pkg/constant/middleware"

	"errors"
	"fmt"
	actionConstant "main-server/pkg/constant/action"
	objectConstant "main-server/pkg/constant/object"
	roleConstant "main-server/pkg/constant/role"
	tableConstant "main-server/pkg/constant/table"
	adminModel "main-server/pkg/model/admin"
	rbacModel "main-server/pkg/model/rbac"
	userModel "main-server/pkg/model/user"
	workerModel "main-server/pkg/model/worker"
	"strconv"
	"time"

	"github.com/casbin/casbin/v2"
	"github.com/gin-gonic/gin"
	"github.com/jmoiron/sqlx"
	uuid "github.com/satori/go.uuid"
)

type AdminPostgres struct {
	db       *sqlx.DB
	enforcer *casbin.Enforcer
	domain   *DomainPostgres
	role     *RolePostgres
	user     *UserPostgres
}

/* Function for create new struct of AdminPostgres */
func NewAdminPostgres(
	db *sqlx.DB,
	enforcer *casbin.Enforcer,
	domain *DomainPostgres,
	role *RolePostgres,
	user *UserPostgres,
) *AdminPostgres {
	return &AdminPostgres{
		db:       db,
		enforcer: enforcer,
		domain:   domain,
		role:     role,
		user:     user,
	}
}

/* Метод для получения информации обо всех пользователях */
func (r *AdminPostgres) GetAllUsers(c *gin.Context) (adminModel.UsersResponseModel, error) {
	// Получение email-адресов всех пользователей
	query := fmt.Sprintf(`SELECT email FROM %s`, tableConstant.U_USERS)
	var users []adminModel.UserResponseModel

	if err := r.db.Select(&users, query); err != nil {
		return adminModel.UsersResponseModel{}, err
	}

	return adminModel.UsersResponseModel{
		Users: &users,
	}, nil
}

/* Функция создания новой компании (доступно админу) */
func (r *AdminPostgres) CreateCompany(userIdentity *userModel.UserIdentityModel, data adminModel.CompanyModel) (adminModel.CompanyModel, error) {
	// Проверка существования пользователя с конкретным email-адресом
	user, err := r.user.Get("email", data.EmailAdmin, true)
	if err != nil {
		return adminModel.CompanyModel{}, err
	}

	// Обёртка всех операций в одну транзакцию в рамках текущей функции
	tx, err := r.db.Begin()
	if err != nil {
		return adminModel.CompanyModel{}, err
	}

	query := fmt.Sprintf("INSERT INTO %s (uuid, data, created_at, updated_at, users_id) values ($1, $2, $3, $4, $5) RETURNING id", tableConstant.CB_COMPANIES)
	var companyId int
	companyUuid := uuid.NewV4()

	row := tx.QueryRow(query, companyUuid, data, time.Now(), time.Now(), userIdentity.UserId)
	if err := row.Scan(&companyId); err != nil {
		tx.Rollback()
		return adminModel.CompanyModel{}, err
	}

	// Добавление информации о новом объекте (объект в данном случае - это компания)
	var typesObjects rbacModel.TypesObjectsModel
	query = fmt.Sprintf("SELECT * FROM %s WHERE value=$1", tableConstant.AC_TYPES_OBJECTS)
	if r.db.Get(&typesObjects, query, objectConstant.COMPANY); err != nil {
		tx.Rollback()
		return adminModel.CompanyModel{}, err
	}

	query = fmt.Sprintf("INSERT INTO %s (value, types_objects_id) values ($1, $2)", tableConstant.AC_OBJECTS)
	if _, err = tx.Exec(query, companyUuid, typesObjects.Id); err != nil {
		tx.Rollback()
		return adminModel.CompanyModel{}, err
	}

	// Получение роли администратора-застройщика, которая будет выдана пользователю
	roleAdmin, err := r.role.Get("value", roleConstant.ROLE_BUILDER_ADMIN, true)
	if err != nil {
		tx.Rollback()
		return adminModel.CompanyModel{}, err
	}

	// Определяем, присутствует ли пользователь в других компаниях
	query = fmt.Sprintf("SELECT * FROM %s tl WHERE tl.users_id = $1", tableConstant.CB_WORKERS)
	var workers []workerModel.WorkerDbModel
	if err = r.db.Select(&workers, query, user.Id); err != nil {
		tx.Rollback()
		return adminModel.CompanyModel{}, err
	}

	if len(workers) > 0 {
		tx.Rollback()
		return adminModel.CompanyModel{}, errors.New("Ошибка: данный пользователь находится в другой компании")
	}

	// Добавление нового участника в компаниию
	query = fmt.Sprintf(`
		INSERT INTO %s (uuid, data, created_at, updated_at, users_id, companies_id) 
		values ($1, $2, $3, $4, $5, $6) RETURNING id`,
		tableConstant.CB_WORKERS,
	)

	workerInfo := workerModel.WorkerDataDbModel{}
	var workerId int
	row = tx.QueryRow(query, uuid.NewV4().String(), workerInfo, time.Now(), time.Now(), user.Id, companyId)
	if err := row.Scan(&workerId); err != nil {
		tx.Rollback()
		return adminModel.CompanyModel{}, err
	}

	var userCreatorId string = strconv.Itoa(userIdentity.UserId)
	var userId string = strconv.Itoa(user.Id)
	var domainId string = strconv.Itoa(userIdentity.DomainId)
	var roleAdminId string = strconv.Itoa(roleAdmin.Id)

	// Получение модели GPSubjectModel по строке
	gpsm, err := rbacModel.NewGPSubjectModel(fmt.Sprintf("%s%s%s", roleAdminId, rbacModel.Separator, companyUuid.String()))
	if err != nil {
		tx.Rollback()
		return adminModel.CompanyModel{}, err
	}

	policiesForCreator := [][]string{
		{userCreatorId, domainId, companyUuid.String(), actionConstant.DELETE},
		{userCreatorId, domainId, companyUuid.String(), actionConstant.MODIFY},
		{userCreatorId, domainId, companyUuid.String(), actionConstant.READ},
	}

	policiesForUser := [][]string{
		{userCreatorId, domainId, companyUuid.String(), actionConstant.DELETE},
		{userCreatorId, domainId, companyUuid.String(), actionConstant.MODIFY},
		{userCreatorId, domainId, companyUuid.String(), actionConstant.READ},
	}

	// Обновление политик управления доступа для текущего пользователя (администратор, менеджер и выше)
	if _, err = r.enforcer.AddPolicies(policiesForCreator); err != nil {
		tx.Rollback()
		return adminModel.CompanyModel{}, err
	}

	// Обновление политик управления доступа для админа-застройщика
	if _, err = r.enforcer.AddPolicies(policiesForUser); err != nil {
		r.enforcer.RemovePolicies(policiesForCreator)
		tx.Rollback()
		return adminModel.CompanyModel{}, err
	}

	// Добавление пользователя в группу администраторов в контексте данной компании
	if _, err = r.enforcer.AddRoleForUserInDomain(userId, gpsm.ToString(), domainId); err != nil {
		r.enforcer.RemovePolicies(policiesForCreator)
		r.enforcer.RemovePolicies(policiesForUser)
		tx.Rollback()
		return adminModel.CompanyModel{}, err
	}

	// Сохранение результатов
	if err := tx.Commit(); err != nil {
		r.enforcer.RemovePolicies(policiesForCreator)
		r.enforcer.RemovePolicies(policiesForUser)
		r.enforcer.DeleteRoleForUserInDomain(userId, gpsm.ToString(), domainId)

		tx.Rollback()
		return adminModel.CompanyModel{}, err
	}

	return data, nil
}

/* Метод структуры для создания нового менеджера в системе */
func (r *AdminPostgres) AddUserAccess(user *userModel.UserIdentityModel, data adminModel.SystemPermissionModel) (bool, error) {
	err := data.Check(r.db)
	if err != nil {
		return false, err
	}
	roleInfo, err := r.role.Get("uuid", *data.RoleUuid, true)
	if err != nil {
		return false, err
	}
	userInfo, err := r.user.Get("email", data.Email, true)
	if err != nil {
		return false, err
	}

	// Добавление новой роли пользователю
	if data.RoleUuid != nil {
		_, err := r.enforcer.AddRoleForUserInDomain(strconv.Itoa(userInfo.Id), strconv.Itoa(roleInfo.Id), strconv.Itoa(user.DomainId))

		if err != nil {
			return false, err
		}
	}

	// Добавление новых прав пользователю
	if len(data.PermissionList) > 0 {
		for _, item := range data.PermissionList {
			for _, subItem := range item.ActionList {
				r.enforcer.AddPolicy(strconv.Itoa(userInfo.Id), strconv.Itoa(user.DomainId), item.ObjectUuid, subItem)
			}
		}
	}

	return true, nil
}
