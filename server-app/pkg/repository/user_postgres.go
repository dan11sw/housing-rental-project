package repository

import (
	"encoding/json"
	"errors"
	"fmt"
	middlewareConstant "main-server/pkg/constant/middleware"
	tableConstant "main-server/pkg/constant/table"
	apartmentModel "main-server/pkg/model/apartment"
	companyModel "main-server/pkg/model/company"
	objectModel "main-server/pkg/model/object"
	projectModel "main-server/pkg/model/project"
	rbacModel "main-server/pkg/model/rbac"
	resourceModel "main-server/pkg/model/resource"
	userModel "main-server/pkg/model/user"
	"sort"
	"strconv"
	"strings"

	"github.com/casbin/casbin/v2"
	"github.com/gin-gonic/gin"
	"github.com/jmoiron/sqlx"
	"github.com/samber/lo"
	"github.com/spf13/viper"
	"github.com/thoas/go-funk"
	"golang.org/x/crypto/bcrypt"
)

type UserPostgres struct {
	db       *sqlx.DB
	enforcer *casbin.Enforcer
	domain   *DomainPostgres
	role     *RolePostgres
}

/*
* Функция создания экземпляра сервиса
 */
func NewUserPostgres(
	db *sqlx.DB, enforcer *casbin.Enforcer,
	domain *DomainPostgres, role *RolePostgres,
) *UserPostgres {
	return &UserPostgres{
		db:       db,
		enforcer: enforcer,
		domain:   domain,
		role:     role,
	}
}

func (r *UserPostgres) Get(column string, value interface{}, check bool) (*userModel.UserModel, error) {
	var users []userModel.UserModel
	query := fmt.Sprintf("SELECT * FROM %s WHERE %s=$1", tableConstant.U_USERS, column)

	var err error

	switch value.(type) {
	case int:
		err = r.db.Select(&users, query, value.(int))
		break
	case string:
		err = r.db.Select(&users, query, value.(string))
		break
	}

	if len(users) <= 0 {
		if check {
			return nil, errors.New(fmt.Sprintf("Ошибка: пользователя по запросу %s:%s не найдено!", column, value))
		}

		return nil, nil
	}

	return &users[len(users)-1], err
}

func (r *UserPostgres) GetProfile(c *gin.Context) (userModel.UserProfileModel, error) {
	usersId, _ := c.Get(middlewareConstant.USER_CTX)

	var profile userModel.UserProfileModel
	var email userModel.UserEmailModel

	query := fmt.Sprintf("SELECT data FROM %s tl WHERE tl.users_id = $1 LIMIT 1",
		tableConstant.U_USERS_DATA,
	)

	err := r.db.Get(&profile, query, usersId)
	if err != nil {
		return userModel.UserProfileModel{}, err
	}

	query = fmt.Sprintf("SELECT email FROM %s tl WHERE tl.id = $1 LIMIT 1", tableConstant.U_USERS)

	err = r.db.Get(&email, query, usersId)
	if err != nil {
		return userModel.UserProfileModel{}, err
	}

	return userModel.UserProfileModel{
		Email: email.Email,
		Data:  profile.Data,
	}, nil
}

func (r *UserPostgres) UpdateProfile(c *gin.Context, data userModel.UserProfileUpdateDataModel) (userModel.UserDataDbModel, error) {
	usersId, _ := c.Get(middlewareConstant.USER_CTX)

	userJsonb, err := json.Marshal(data)
	if err != nil {
		return userModel.UserDataDbModel{}, err
	}

	tx, err := r.db.Begin()
	if err != nil {
		return userModel.UserDataDbModel{}, err
	}

	query := fmt.Sprintf("UPDATE %s tl SET data=$1 WHERE tl.users_id = $2", tableConstant.U_USERS_DATA)

	// Update data about user profile
	_, err = tx.Exec(query, userJsonb, usersId)
	if err != nil {
		tx.Rollback()
		return userModel.UserDataDbModel{}, err
	}

	query = fmt.Sprintf("SELECT data FROM %s tl WHERE users_id=$1 LIMIT 1", tableConstant.U_USERS_DATA)
	var userData []userModel.UserDataModel

	err = r.db.Select(&userData, query, usersId)

	if err != nil {
		tx.Rollback()
		return userModel.UserDataDbModel{}, err
	}

	if len(userData) <= 0 {
		tx.Rollback()
		return userModel.UserDataDbModel{}, errors.New("Данных у пользователя нет")
	}

	var dataFromJson userModel.UserDataDbModel
	err = json.Unmarshal([]byte(userData[0].Data), &dataFromJson)

	if err != nil {
		tx.Rollback()
		return userModel.UserDataDbModel{}, err
	}

	// Change password
	if data.Password != nil {
		hashedPassword, err := bcrypt.GenerateFromPassword([]byte(*data.Password), viper.GetInt("crypt.cost"))
		if err != nil {
			tx.Rollback()
			return userModel.UserDataDbModel{}, err
		}

		query := fmt.Sprintf("UPDATE %s SET password=$1 WHERE id=$2", tableConstant.U_USERS)
		_, err = r.db.Exec(query, string(hashedPassword), usersId)

		if err != nil {
			tx.Rollback()
			return userModel.UserDataDbModel{}, err
		}
	}

	err = tx.Commit()

	if err != nil {
		tx.Rollback()
		return userModel.UserDataDbModel{}, err
	}

	return dataFromJson, nil
}

/* Обновление изображения профиля пользователя */
func (r *UserPostgres) UpdateProfileImage(userIdentity *userModel.UserIdentityModel, resource *resourceModel.ImageModel) (*resourceModel.ImageModel, error) {
	tx, err := r.db.Begin()
	if err != nil {
		return nil, err
	}

	// Запрос на обновление информации о изображении пользователя
	query := fmt.Sprintf(
		`UPDATE %s u SET data = jsonb_set(data, '{avatar}', to_jsonb($1::text), true) WHERE u.id = $2`,
		tableConstant.U_USERS_DATA,
	)

	// Выполнение запроса на обновление
	if _, err = r.db.Exec(query, resource.Filepath, userIdentity.UserId); err != nil {
		tx.Rollback()
		return nil, err
	}

	// Фиксация изменений в транзакции
	if err = tx.Commit(); err != nil {
		tx.Rollback()
		return nil, err
	}

	return resource, nil
}

/* Получение информации о компании, в которой находится текущий пользователь */
func (r *UserPostgres) GetUserCompany(userIdentity *userModel.UserIdentityModel) (companyModel.CompanyInfoModelEx, error) {
	query := fmt.Sprintf(`
			SELECT DISTINCT cbc.*
			FROM %s cbc
			JOIN %s cbw ON cbw.companies_id = cbc.id
			WHERE cbw.users_id = $1;
	`, tableConstant.CB_COMPANIES, tableConstant.CB_WORKERS)

	var companies []companyModel.CompanyDbModel
	if err := r.db.Select(&companies, query, userIdentity.UserId); err != nil {
		return companyModel.CompanyInfoModelEx{}, err
	}
	if len(companies) <= 0 {
		return companyModel.CompanyInfoModelEx{}, nil
	}

	company := companies[len(companies)-1]
	policies := r.enforcer.GetFilteredPolicy(0, strconv.Itoa(userIdentity.UserId), strconv.Itoa(userIdentity.DomainId), company.Uuid)
	rules := lo.Map(policies, func(x []string, _ int) string {
		return x[len(x)-1]
	})

	return companyModel.CompanyInfoModelEx{
		Uuid:      company.Uuid,
		Data:      company.Data,
		CreatedAt: company.CreatedAt,
		Rules:     rules,
	}, nil
}

/* Проверка доступа пользователя */
func (r *UserPostgres) AccessCheck(userId, domainId int, value rbacModel.RoleValueModel) (bool, error) {
	role, err := r.role.Get("value", value.Value, true)
	if err != nil {
		return false, err
	}

	result, err := r.enforcer.HasRoleForUser(strconv.Itoa(userId), strconv.Itoa(role.Id), strconv.Itoa(domainId))
	if err != nil {
		return false, err
	}

	return result, nil
}

/* Метод для получения информации о всех ролях пользователя (функциональные модули пользователя) */
func (r *UserPostgres) GetAllRoles(user userModel.UserIdentityModel) (*userModel.UserRoleModel, error) {
	if err := r.enforcer.LoadPolicy(); err != nil {
		return nil, err
	}

	// Определение всех групп, в которых участвует пользователь
	roles, err := r.enforcer.GetRolesForUser(strconv.Itoa(user.UserId), strconv.Itoa(user.DomainId))
	var userRole userModel.UserRoleModel
	userRole.Domain = user.DomainUuid

	query := fmt.Sprintf(`
		SELECT value FROM %s ru WHERE ru.id = $1 LIMIT 1
	`, tableConstant.AC_ROLES)

	// Определяем данные для пользователя
	for _, item := range roles {
		var value userModel.RoleContextModel
		value.Context = nil

		subItems := strings.Split(item, rbacModel.Separator)
		if len(subItems) > 1 {
			value.Context = &subItems[len(subItems)-1]
		}

		var nameRole []string
		if err = r.db.Select(&nameRole, query, subItems[0]); err != nil {
			return nil, err
		}
		if len(nameRole) == 0 {
			return nil, errors.New("Ошибка: определённой роли не присутствует в базе данных")
		}

		value.Name = nameRole[len(nameRole)-1]
		userRole.Roles = append(userRole.Roles, value)
	}

	return &userRole, nil
}

/* Получение всех проектов */
func (r *UserPostgres) GetProjects(data projectModel.ProjectCountModel) (projectModel.ProjectAnyCountModel, error) {
	var projects []projectModel.ProjectLowInfoModel
	sum := (data.Count + data.Limit)

	query := fmt.Sprintf(`SELECT tl.id, tl.uuid, tl.data, tr.data as company_data, tr.uuid as company_uuid FROM %s tl
	INNER JOIN %s tr ON tl.companies_id = tr.id;`, tableConstant.CB_PROJECTS, tableConstant.CB_COMPANIES)

	err := r.db.Select(&projects, query)
	if err != nil {
		return projectModel.ProjectAnyCountModel{}, err
	}

	// Получение информации об объектах
	for index, item := range projects {
		var entities []objectModel.EntityModel
		query = fmt.Sprintf("SELECT * FROM %s tl WHERE tl.cb_projects_id = $1", tableConstant.CB_ENTITIES)
		err := r.db.Select(&entities, query, item.Id)
		if err != nil {
			return projectModel.ProjectAnyCountModel{}, err
		}

		for subIndex, subItem := range entities {
			// Сбор информации о изображении объектов
			var images []objectModel.EntityImageModel
			query = fmt.Sprintf("SELECT id, filepath FROM %s tl WHERE tl.cb_entities_id = $1;", tableConstant.CB_ENTITIES_IMAGES)
			err := r.db.Select(&images, query, subItem.Id)
			if err != nil {
				return projectModel.ProjectAnyCountModel{}, err
			}

			entities[subIndex].Images = make([]objectModel.EntityImageModel, 0)
			entities[subIndex].Images = append(entities[subIndex].Images,
				funk.Map(images, func(u objectModel.EntityImageModel) objectModel.EntityImageModel {
					u.Filepath = fmt.Sprintf("%s/%s", viper.GetString("api_url"), u.Filepath)
					return u
				}).([]objectModel.EntityImageModel)...,
			)

			var apartments []apartmentModel.ApartmentModel
			query = fmt.Sprintf("SELECT * FROM %s tl WHERE tl.cb_entities_id = $1", tableConstant.CB_APARTMENTS)
			err = r.db.Select(&apartments, query, subItem.Id)
			if err != nil {
				return projectModel.ProjectAnyCountModel{}, err
			}

			for subSubIndex, subSubItem := range apartments {
				// Сбор информации о изображении квартир
				var images []apartmentModel.ApartmentImageModel
				query = fmt.Sprintf("SELECT id, filepath FROM %s tl WHERE tl.cb_apartments_id = $1;", tableConstant.CB_APARTMENTS_IMAGES)
				err := r.db.Select(&images, query, subSubItem.Id)
				if err != nil {
					return projectModel.ProjectAnyCountModel{}, err
				}

				apartments[subSubIndex].Images = make([]apartmentModel.ApartmentImageModel, 0)
				apartments[subSubIndex].Images = append(apartments[subSubIndex].Images,
					funk.Map(images, func(u apartmentModel.ApartmentImageModel) apartmentModel.ApartmentImageModel {
						u.Filepath = fmt.Sprintf("%s/%s", viper.GetString("api_url"), u.Filepath)
						return u
					}).([]apartmentModel.ApartmentImageModel)...,
				)
			}

			entities[subIndex].Apartments = make([]apartmentModel.ApartmentModel, 0)
			entities[subIndex].Apartments = append(entities[subIndex].Apartments, apartments...)
		}

		projects[index].Data.Logo = fmt.Sprintf("%s/%s", viper.GetString("api_url"), projects[index].Data.Logo)
		projects[index].CompanyData.Logo = fmt.Sprintf("%s/%s", viper.GetString("api_url"), projects[index].CompanyData.Logo)
		projects[index].Objects = make([]objectModel.EntityModel, 0)
		projects[index].Objects = append(projects[index].Objects, entities...)
	}

	sort.SliceStable(projects, func(i, j int) bool {
		return projects[i].Id > projects[j].Id
	})

	if data.Count >= len(projects) {
		return projectModel.ProjectAnyCountModel{}, nil
	}

	if sum >= len(projects) {
		sum -= (sum - len(projects))
	}

	return projectModel.ProjectAnyCountModel{
		Projects: projects[data.Count:sum],
		Count:    (sum - data.Count),
	}, nil
}

/* Получение короткой информации о застройщиках */
func (r *UserPostgres) GetShortBuilders() ([]companyModel.CompanyShortModel, error) {
	var companies []companyModel.CompanyShortModel

	query := fmt.Sprintf(`SELECT c.uuid, c.data->>'title' as title FROM %s c`, tableConstant.CB_COMPANIES)

	err := r.db.Select(&companies, query)
	if err != nil {
		return nil, err
	}

	return companies, nil
}

/* Получение списка застройщиков */
func (r *UserPostgres) GetBuilders(data companyModel.CompanyCountModel) (companyModel.CompanyAnyCountModel, error) {
	var companies []companyModel.CompanyLowInfoModel
	sum := (data.Count + data.Limit)

	query := fmt.Sprintf(`SELECT *, (SELECT COALESCE(SUM(count_objects), 0) FROM (
			SELECT (SELECT COUNT(*) FROM %s cb_e where cb_e.cb_projects_id = cb_p.id) as count_objects FROM %s cb_c
			INNER JOIN %s cb_p ON cb_p.companies_id = cb_c.id
			WHERE cb_c.id = B.id) as A) as count_objects FROM %s B`,
		tableConstant.CB_ENTITIES, tableConstant.CB_COMPANIES, tableConstant.CB_PROJECTS, tableConstant.CB_COMPANIES)

	err := r.db.Select(&companies, query)
	if err != nil {
		return companyModel.CompanyAnyCountModel{}, err
	}

	sort.SliceStable(companies, func(i, j int) bool {
		return companies[i].CountObjects > companies[j].CountObjects
	})

	if data.Count >= len(companies) {
		return companyModel.CompanyAnyCountModel{}, nil
	}

	if sum >= len(companies) {
		sum -= (sum - len(companies))
	}

	return companyModel.CompanyAnyCountModel{
		Companies: companies[data.Count:sum],
		Count:     (sum - data.Count),
	}, nil
}

func (r *UserPostgres) GetBuilder(data companyModel.CompanyUuidModel) (companyModel.CompanyGetResponse, error) {
	company, err := r.GetCompany("uuid", data.Uuid, true)
	if err != nil {
		return companyModel.CompanyGetResponse{}, errors.New(fmt.Sprintf("Ошибка: застройщика с идентификатором %s не найдено", data.Uuid))
	}

	return companyModel.CompanyGetResponse{
		Uuid:      company.Uuid,
		Data:      company.Data,
		CreatedAt: company.CreatedAt,
		UpdatedAt: company.UpdatedAt,
	}, nil
}

func (r *UserPostgres) GetCompany(column string, value interface{}, check bool) (*companyModel.CompanyDbModel, error) {
	var companies []companyModel.CompanyDbModel
	query := fmt.Sprintf("SELECT * FROM %s WHERE %s=$1", tableConstant.CB_COMPANIES, column)

	var err error

	switch value.(type) {
	case int:
		err = r.db.Select(&companies, query, value.(int))
		break
	case string:
		err = r.db.Select(&companies, query, value.(string))
		break
	}

	if len(companies) <= 0 {
		if check {
			return nil, errors.New(fmt.Sprintf("Ошибка: компании по запросу %s:%s не найдено!", column, value))
		}

		return nil, nil
	}

	return &companies[len(companies)-1], err
}

/* Получение информации о конкретном проекте */
func (r *UserPostgres) GetProject(data projectModel.ProjectUuidModel) (projectModel.ProjectLowInfoModel, error) {
	var projects []projectModel.ProjectLowInfoModel

	query := fmt.Sprintf(`SELECT tl.id, tl.uuid, tl.data, tl.workers_id, tr.data as company_data, tr.uuid as company_uuid FROM %s tl
	INNER JOIN %s tr ON tl.companies_id = tr.id WHERE tl.uuid = $1 LIMIT 1;`, tableConstant.CB_PROJECTS, tableConstant.CB_COMPANIES)

	err := r.db.Select(&projects, query, data.Uuid)
	if err != nil {
		return projectModel.ProjectLowInfoModel{}, err
	}

	if len(projects) != 1 {
		return projectModel.ProjectLowInfoModel{},
			errors.New(fmt.Sprintf("Ошибка: проекта с идентификатором %s не найдено", data.Uuid))
	}

	project := projects[len(projects)-1]

	// Поиск менеджера проекта
	var managers []projectModel.ManagerModel
	query = fmt.Sprintf(`SELECT tr.uuid, tr.email, 
		td.data->>'nickname' as nickname, 
		td.data->>'name' as name, 
	   	td.data->>'surname' as surname, 
	   	td.data->>'patronymic' as patronymic,
		td.data->>'avatar' as avatar
		FROM %s tl
		INNER JOIN %s tr ON tr.id = tl.users_id
		INNER JOIN %s td ON td.users_id = tr.id
		WHERE tl.id = $1 LIMIT 1`, tableConstant.CB_WORKERS, tableConstant.U_USERS, tableConstant.U_USERS_DATA)
	err = r.db.Select(&managers, query, project.WorkersId)
	if err != nil {
		return projectModel.ProjectLowInfoModel{}, err
	}
	project.Manager = &managers[len(managers)-1]

	var entities []objectModel.EntityModel
	query = fmt.Sprintf("SELECT * FROM %s tl WHERE tl.cb_projects_id = $1", tableConstant.CB_ENTITIES)
	err = r.db.Select(&entities, query, project.Id)
	if err != nil {
		return projectModel.ProjectLowInfoModel{}, err
	}

	for subIndex, subItem := range entities {
		var images []objectModel.EntityImageModel
		query = fmt.Sprintf("SELECT id, filepath FROM %s tl WHERE tl.cb_entities_id = $1;", tableConstant.CB_ENTITIES_IMAGES)
		err := r.db.Select(&images, query, subItem.Id)
		if err != nil {
			return projectModel.ProjectLowInfoModel{}, err
		}

		entities[subIndex].Images = make([]objectModel.EntityImageModel, 0)
		entities[subIndex].Images = append(entities[subIndex].Images,
			funk.Map(images, func(u objectModel.EntityImageModel) objectModel.EntityImageModel {
				u.Filepath = fmt.Sprintf("%s/%s", viper.GetString("api_url"), u.Filepath)
				return u
			}).([]objectModel.EntityImageModel)...,
		)

		var apartments []apartmentModel.ApartmentModel
		query = fmt.Sprintf("SELECT * FROM %s tl WHERE tl.cb_entities_id = $1", tableConstant.CB_APARTMENTS)
		err = r.db.Select(&apartments, query, subItem.Id)
		if err != nil {
			return projectModel.ProjectLowInfoModel{}, err
		}

		for subSubIndex, subSubItem := range apartments {
			// Сбор информации о изображении квартир
			var images []apartmentModel.ApartmentImageModel
			query = fmt.Sprintf("SELECT id, filepath FROM %s tl WHERE tl.cb_apartments_id = $1;", tableConstant.CB_APARTMENTS_IMAGES)
			err := r.db.Select(&images, query, subSubItem.Id)
			if err != nil {
				return projectModel.ProjectLowInfoModel{}, err
			}

			apartments[subSubIndex].Images = make([]apartmentModel.ApartmentImageModel, 0)
			apartments[subSubIndex].Images = append(apartments[subSubIndex].Images,
				funk.Map(images, func(u apartmentModel.ApartmentImageModel) apartmentModel.ApartmentImageModel {
					u.Filepath = fmt.Sprintf("%s/%s", viper.GetString("api_url"), u.Filepath)
					return u
				}).([]apartmentModel.ApartmentImageModel)...,
			)
		}

		entities[subIndex].Apartments = make([]apartmentModel.ApartmentModel, 0)
		entities[subIndex].Apartments = append(entities[subIndex].Apartments, apartments...)
	}

	project.Data.Logo = fmt.Sprintf("%s/%s", viper.GetString("api_url"), project.Data.Logo)
	project.CompanyData.Logo = fmt.Sprintf("%s/%s", viper.GetString("api_url"), project.CompanyData.Logo)
	project.Objects = make([]objectModel.EntityModel, 0)
	project.Objects = append(project.Objects, entities...)

	return project, nil
}

/* Получение информации о конкретном объекте */
func (r *UserPostgres) GetObject(data objectModel.ObjectUuidModel) (objectModel.EntityModel, error) {
	var entities []objectModel.EntityModel
	query := fmt.Sprintf("SELECT * FROM %s tl WHERE tl.uuid = $1", tableConstant.CB_ENTITIES)
	err := r.db.Select(&entities, query, data.Uuid)
	if err != nil {
		return objectModel.EntityModel{}, err
	}

	if len(entities) != 1 {
		return objectModel.EntityModel{},
			errors.New(fmt.Sprintf("Ошибка: объекта с идентификатором %s не найдено", data.Uuid))
	}

	object := entities[len(entities)-1]

	var projects []objectModel.EProjectModel
	query = fmt.Sprintf(`SELECT tl.*, tc.data as company_data, tc.uuid as company_uuid FROM %s tl
		INNER JOIN %s tr ON tr.cb_projects_id = tl.id
		INNER JOIN %s tc ON tl.companies_id = tc.id
		WHERE tr.uuid = $1`, tableConstant.CB_PROJECTS, tableConstant.CB_ENTITIES, tableConstant.CB_COMPANIES)
	err = r.db.Select(&projects, query, data.Uuid)
	if err != nil {
		return objectModel.EntityModel{}, err
	}

	if len(projects) == 0 {
		return objectModel.EntityModel{},
			errors.New(fmt.Sprintf("Ошибка: объект с идентификатором %s не принадлежит ни одному проекту", data.Uuid))
	}

	object.Project = &projects[len(projects)-1]

	// Поиск менеджера проекта
	var managers []objectModel.ManagerModel
	query = fmt.Sprintf(`SELECT tr.uuid, tr.email, 
		td.data->>'nickname' as nickname, 
		td.data->>'name' as name, 
	   	td.data->>'surname' as surname, 
	   	td.data->>'patronymic' as patronymic,
		td.data->>'avatar' as avatar
		FROM %s tl
		INNER JOIN %s tr ON tr.id = tl.users_id
		INNER JOIN %s td ON td.users_id = tr.id
		WHERE tl.id = $1 LIMIT 1`, tableConstant.CB_WORKERS, tableConstant.U_USERS, tableConstant.U_USERS_DATA)
	err = r.db.Select(&managers, query, object.Project.WorkersId)
	if err != nil {
		return objectModel.EntityModel{}, err
	}
	object.Project.Manager = &managers[len(managers)-1]

	// Загрузка изображений для объекта
	var images []objectModel.EntityImageModel
	query = fmt.Sprintf("SELECT id, filepath FROM %s tl WHERE tl.cb_entities_id = $1;", tableConstant.CB_ENTITIES_IMAGES)
	err = r.db.Select(&images, query, object.Id)
	if err != nil {
		return objectModel.EntityModel{}, err
	}

	object.Images = make([]objectModel.EntityImageModel, 0)
	object.Images = append(object.Images,
		funk.Map(images, func(u objectModel.EntityImageModel) objectModel.EntityImageModel {
			u.Filepath = fmt.Sprintf("%s/%s", viper.GetString("api_url"), u.Filepath)
			return u
		}).([]objectModel.EntityImageModel)...,
	)

	// Загрузка информации о квартирах объекта
	var apartments []apartmentModel.ApartmentModel
	query = fmt.Sprintf("SELECT * FROM %s tl WHERE tl.cb_entities_id = $1", tableConstant.CB_APARTMENTS)
	err = r.db.Select(&apartments, query, object.Id)
	if err != nil {
		return objectModel.EntityModel{}, err
	}

	for subSubIndex, subSubItem := range apartments {
		// Сбор информации о изображении квартир
		var images []apartmentModel.ApartmentImageModel
		query = fmt.Sprintf("SELECT id, filepath FROM %s tl WHERE tl.cb_apartments_id = $1;", tableConstant.CB_APARTMENTS_IMAGES)
		err := r.db.Select(&images, query, subSubItem.Id)
		if err != nil {
			return objectModel.EntityModel{}, err
		}

		apartments[subSubIndex].Images = make([]apartmentModel.ApartmentImageModel, 0)
		apartments[subSubIndex].Images = append(apartments[subSubIndex].Images,
			funk.Map(images, func(u apartmentModel.ApartmentImageModel) apartmentModel.ApartmentImageModel {
				u.Filepath = fmt.Sprintf("%s/%s", viper.GetString("api_url"), u.Filepath)
				return u
			}).([]apartmentModel.ApartmentImageModel)...,
		)
	}

	object.Apartments = make([]apartmentModel.ApartmentModel, 0)
	object.Apartments = append(object.Apartments, apartments...)

	return object, nil
}

/* Получение информации о конкретной квартире */
func (r *UserPostgres) GetApartment(data apartmentModel.ApartmentUuidModel) (apartmentModel.ApartmentModel, error) {
	var apartments []apartmentModel.ApartmentModel
	query := fmt.Sprintf("SELECT * FROM %s tl WHERE tl.uuid = $1", tableConstant.CB_APARTMENTS)
	err := r.db.Select(&apartments, query, data.Uuid)
	if err != nil {
		return apartmentModel.ApartmentModel{}, err
	}

	if len(apartments) != 1 {
		return apartmentModel.ApartmentModel{},
			errors.New(fmt.Sprintf("Ошибка: квартиры с идентификатором %s не найдено", data.Uuid))
	}

	apartment := apartments[len(apartments)-1]

	// Поиск менеджера проекта
	var managers []apartmentModel.ManagerModel
	query = fmt.Sprintf(`SELECT u_u.uuid, u_u.email, 
				u_u_d.data->>'nickname' as nickname, 
				u_u_d.data->>'name' as name, 
	   			u_u_d.data->>'surname' as surname, 
	   			u_u_d.data->>'patronymic' as patronymic,
				u_u_d.data->>'avatar' as avatar 
			FROM %s cb_a
			INNER JOIN %s cb_e ON cb_e.id = cb_a.cb_entities_id
			INNER JOIN %s cb_p ON cb_p.id = cb_e.cb_projects_id
			INNER JOIN %s cb_w ON cb_w.id = cb_p.workers_id
			INNER JOIN %s u_u ON u_u.id = cb_w.users_id
			INNER JOIN %s u_u_d ON u_u_d.users_id = u_u.id
			WHERE cb_a.id = $1 LIMIT 1;`,
		tableConstant.CB_APARTMENTS, tableConstant.CB_ENTITIES, tableConstant.CB_PROJECTS,
		tableConstant.CB_WORKERS, tableConstant.U_USERS, tableConstant.U_USERS_DATA,
	)

	err = r.db.Select(&managers, query, apartment.Id)
	if err != nil {
		return apartmentModel.ApartmentModel{}, err
	}
	apartment.Manager = &managers[len(managers)-1]

	// Загрузка изображений для квартиры
	var images []apartmentModel.ApartmentImageModel
	query = fmt.Sprintf("SELECT id, filepath FROM %s tl WHERE tl.cb_apartments_id = $1;", tableConstant.CB_APARTMENTS_IMAGES)
	err = r.db.Select(&images, query, apartment.Id)
	if err != nil {
		return apartmentModel.ApartmentModel{}, err
	}

	apartment.Images = make([]apartmentModel.ApartmentImageModel, 0)
	apartment.Images = append(apartment.Images,
		funk.Map(images, func(u apartmentModel.ApartmentImageModel) apartmentModel.ApartmentImageModel {
			u.Filepath = fmt.Sprintf("%s/%s", viper.GetString("api_url"), u.Filepath)
			return u
		}).([]apartmentModel.ApartmentImageModel)...,
	)

	return apartment, nil
}

/* Получение информации о доступных объектах по фильтру */
func (r *UserPostgres) GetSubjectFilter(data userModel.MapFilterModel) (userModel.MapFilterGetResponse, error) {
	entities := make([]userModel.EntityModel, 0)

	if len(data.TitleCompany) > 0 {
		// Поиск объектов в застройщике
		query := fmt.Sprintf(`SELECT * FROM (SELECT 
			*, 
			(SELECT CAST(COALESCE(AVG(cb_a.price_all), 0) AS integer) as val 
				FROM %s cb_a WHERE cb_a.cb_entities_id = cb_e.id) as avg_price,
			(SELECT COUNT(*)
				FROM %s cb_a2 WHERE cb_a2.cb_entities_id = cb_e.id) as count_apartments
				FROM %s cb_e
				WHERE cb_e.title = $1) as T
		WHERE T.avg_price >= $2 AND T.avg_price <= $3`,
			tableConstant.CB_APARTMENTS, tableConstant.CB_APARTMENTS, tableConstant.CB_ENTITIES)

		err := r.db.Select(&entities, query, data.TitleCompany, data.MinPrice, data.MaxPrice)
		if err != nil {
			return userModel.MapFilterGetResponse{}, err
		}
	} else {
		// Поиск объектов во всех застройщиках
		query := fmt.Sprintf(`SELECT * FROM (SELECT 
				*, 
				(SELECT CAST(COALESCE(AVG(cb_a.price_all), 0) AS integer) as val 
	 				FROM %s cb_a WHERE cb_a.cb_entities_id = cb_e.id) as avg_price,
				(SELECT COUNT(*)
					 FROM %s cb_a2 WHERE cb_a2.cb_entities_id = cb_e.id) as count_apartments
				FROM %s cb_e) as T
				WHERE T.avg_price >= $1 AND T.avg_price <= $2`,
			tableConstant.CB_APARTMENTS, tableConstant.CB_APARTMENTS, tableConstant.CB_ENTITIES)

		err := r.db.Select(&entities, query, data.MinPrice, data.MaxPrice)
		if err != nil {
			return userModel.MapFilterGetResponse{}, err
		}
	}

	for subIndex, subItem := range entities {
		var images []userModel.EntityImageModel
		query := fmt.Sprintf("SELECT id, filepath FROM %s tl WHERE tl.cb_entities_id = $1;", tableConstant.CB_ENTITIES_IMAGES)
		err := r.db.Select(&images, query, subItem.Id)
		if err != nil {
			return userModel.MapFilterGetResponse{}, err
		}

		entities[subIndex].Images = make([]userModel.EntityImageModel, 0)
		entities[subIndex].Images = append(entities[subIndex].Images,
			funk.Map(images, func(u userModel.EntityImageModel) userModel.EntityImageModel {
				u.Filepath = fmt.Sprintf("%s/%s", viper.GetString("api_url"), u.Filepath)
				return u
			}).([]userModel.EntityImageModel)...,
		)
	}

	return userModel.MapFilterGetResponse{
		Objects: entities,
	}, nil
}
