package repository

import (
	//middlewareConstant "main-server/pkg/constant/middleware"

	"database/sql"
	"errors"
	"fmt"
	actionConstant "main-server/pkg/constant/action"
	objectConstant "main-server/pkg/constant/object"
	roleConstant "main-server/pkg/constant/role"
	tableConstant "main-server/pkg/constant/table"
	apartmentModel "main-server/pkg/model/apartment"
	objectModel "main-server/pkg/model/object"
	projectModel "main-server/pkg/model/project"
	"main-server/pkg/model/rbac"
	rbacModel "main-server/pkg/model/rbac"
	"main-server/pkg/model/user"
	userModel "main-server/pkg/model/user"
	workerModel "main-server/pkg/model/worker"
	"os"
	"sort"

	"strconv"
	"time"

	"github.com/casbin/casbin/v2"
	"github.com/jmoiron/sqlx"
	uuid "github.com/satori/go.uuid"
	"github.com/spf13/viper"
	"github.com/thoas/go-funk"
)

type ProjectPostgres struct {
	db        *sqlx.DB
	enforcer  *casbin.Enforcer
	role      *RolePostgres
	user      *UserPostgres
	object    *ObjectPostgres
	company   *CompanyPostgres
	entity    *EntityPostgres
	apartment *ApartmentPostgres
}

/* Функция создания нового экземпляра структуры ProjectPostgres */
func NewProjectPostgres(
	db *sqlx.DB,
	enforcer *casbin.Enforcer,
	role *RolePostgres,
	user *UserPostgres,
	object *ObjectPostgres,
	company *CompanyPostgres,
	entity *EntityPostgres,
	apartment *ApartmentPostgres,
) *ProjectPostgres {
	return &ProjectPostgres{
		db:        db,
		enforcer:  enforcer,
		role:      role,
		user:      user,
		object:    object,
		company:   company,
		entity:    entity,
		apartment: apartment,
	}
}

/* Удаление проекта компании */
func (r *ProjectPostgres) DeleteProject(userIdentity *user.UserIdentityModel, data projectModel.ProjectDeleteModel) (projectModel.ProjectDeleteModel, error) {
	userIdStr := strconv.Itoa(userIdentity.UserId)
	domainIdStr := strconv.Itoa(userIdentity.DomainId)

	// Проверка доступа
	access, err := r.enforcer.Enforce(userIdStr, domainIdStr, data.ProjectUuid, actionConstant.MODIFY)
	if err != nil {
		return projectModel.ProjectDeleteModel{}, err
	}
	if !access {
		accessAdmin, err := r.enforcer.Enforce(userIdStr, domainIdStr, data.CompanyUuid, actionConstant.MODIFY)
		if err != nil {
			return projectModel.ProjectDeleteModel{}, err
		}

		if !accessAdmin {
			return projectModel.ProjectDeleteModel{}, errors.New("Ошибка: нет доступа!")
		}
	}

	// Информация о проекте
	project, err := r.Get("uuid", data.ProjectUuid, true)
	if err != nil {
		return projectModel.ProjectDeleteModel{}, err
	}

	// Информация об объектах
	entities, err := r.entity.GetAll("cb_projects_id", project.Id, false)
	if err != nil {
		return projectModel.ProjectDeleteModel{}, err
	}

	filepaths := make([]string, 0)

	tx, err := r.db.Begin()
	if err != nil {
		return projectModel.ProjectDeleteModel{}, err
	}

	for _, entity := range entities {
		apartments, err := r.apartment.GetAll("cb_entities_id", entity.Id, false)
		if err != nil {
			tx.Rollback()
			return projectModel.ProjectDeleteModel{}, err
		}

		for _, apartment := range apartments {
			images, err := r.apartment.GetImagesAll("cb_apartments_id", apartment.Id, false)
			if err != nil {
				tx.Rollback()
				return projectModel.ProjectDeleteModel{}, err
			}

			// Удаление изображений
			for _, image := range images {
				filepaths = append(filepaths, image.Filepath)
				if _, err := r.apartment.DeleteImage("id", image.Id, tx); err != nil {
					tx.Rollback()
					return projectModel.ProjectDeleteModel{}, err
				}
			}

			// Удаление записи об квартире
			if _, err = r.apartment.Delete("id", apartment.Id, tx); err != nil {
				tx.Rollback()
				return projectModel.ProjectDeleteModel{}, err
			}

			// Удаление правил для текущей квартиры
			/*query := fmt.Sprintf("DELETE FROM %s WHERE v2 = $1", tableConstant.AC_RULES)
			_, err = tx.Exec(query, apartment.Uuid)*/
		}

		images, err := r.entity.GetImagesAll("cb_entities_id", entity.Id, false)
		if err != nil {
			tx.Rollback()
			return projectModel.ProjectDeleteModel{}, err
		}

		// Удаление изображений
		for _, image := range images {
			filepaths = append(filepaths, image.Filepath)
			if _, err := r.entity.DeleteImage("id", image.Id, tx); err != nil {
				tx.Rollback()
				return projectModel.ProjectDeleteModel{}, err
			}
		}

		// Удаление информации об объекте
		if _, err = r.entity.Delete("id", entity.Id, tx); err != nil {
			tx.Rollback()
			return projectModel.ProjectDeleteModel{}, err
		}

		// Удаление правил для текущего объекта
		/*query := fmt.Sprintf("DELETE FROM %s WHERE v2 = $1", tableConstant.AC_RULES)
		_, err = tx.Exec(query, entity.Uuid)*/
	}

	// Удаление правил для проекта
	query := fmt.Sprintf("DELETE FROM %s WHERE v2 = $1", tableConstant.AC_RULES)
	_, err = tx.Exec(query, project.Uuid)

	filepaths = append(filepaths, project.Data.Logo)

	// Удаление проекта
	if _, err = r.Delete("id", project.Id, tx); err != nil {
		tx.Rollback()
		return projectModel.ProjectDeleteModel{}, err
	}

	err = tx.Commit()
	if err != nil {
		tx.Rollback()
		return projectModel.ProjectDeleteModel{}, err
	}

	// Удаление всех файлов проекта
	for _, filepath := range filepaths {
		if _, err := os.Stat(filepath); err == nil {
			if err = os.Remove(filepath); err != nil {
				return projectModel.ProjectDeleteModel{}, err
			}
		}
	}

	return data, nil
}

/* Создание нового проекта в компании */
func (r *ProjectPostgres) CreateProject(
	userIdentity *user.UserIdentityModel,
	data projectModel.ProjectCreateModel,
) (projectModel.ProjectCreateModel, error) {
	// Получение информации о компании
	company, err := r.company.Get("uuid", data.CompanyUuid, true)
	if err != nil {
		return projectModel.ProjectCreateModel{}, err
	}

	// Определение пользователя в системе
	manager, err := r.user.Get("email", data.Manager.Email, true)
	if err != nil {
		return projectModel.ProjectCreateModel{}, err
	}

	// Определяем, присутствует ли пользователь в других компаниях на позиции менеджера
	query := fmt.Sprintf("SELECT * FROM %s tl WHERE tl.companies_id != $1 AND tl.users_id = $2", tableConstant.CB_WORKERS)
	var workers []workerModel.WorkerDbModel
	err = r.db.Select(&workers, query, company.Id, manager.Id)
	if err != nil {
		return projectModel.ProjectCreateModel{}, err
	}

	if len(workers) > 0 {
		return projectModel.ProjectCreateModel{}, errors.New("Ошибка: данный пользователь уже является менеджеров в другой компании")
	}

	// Проверка на существование worker'a в системе
	query = fmt.Sprintf("SELECT * FROM %s WHERE companies_id = $1 and users_id = $2", tableConstant.CB_WORKERS)
	err = r.db.Select(&workers, query, company.Id, manager.Id)
	if err != nil {
		return projectModel.ProjectCreateModel{}, err
	}

	// Идентификатор работника (worker'a)
	var workerId int

	// Начало транзакции
	tx, err := r.db.Begin()
	if err != nil {
		return projectModel.ProjectCreateModel{}, err
	}

	// Если пользователь ещё не был добавлен в компанию (ещё обычный пользователь)
	if len(workers) <= 0 {
		// Добавление новой записи работника в систему
		query = fmt.Sprintf(`
				INSERT INTO %s (uuid, data, created_at, updated_at, users_id, companies_id) 
				values ($1, $2, $3, $4, $5, $6) RETURNING id`,
			tableConstant.CB_WORKERS,
		)

		fmt.Println("ebat")
		row := tx.QueryRow(query, uuid.NewV4().String(), "{}", time.Now(), time.Now(), manager.Id, company.Id)
		if err := row.Scan(&workerId); err != nil {
			tx.Rollback()
			return projectModel.ProjectCreateModel{}, err
		}

		fmt.Println("teba v rot")

		// Получение роли "застройщик-менеджер"
		role, err := r.role.Get("value", roleConstant.ROLE_BUILDER_MANAGER, true)
		if err != nil {
			tx.Rollback()
			return projectModel.ProjectCreateModel{}, err
		}

		// Модель для представления группы и информационного ресурса, в рамках которого есть определённая группа
		gpsm := rbac.GPSubjectModel{
			RoleId:     role.Id,
			ObjectUuid: data.CompanyUuid,
		}

		// Добавление пользователя в группу менеджеров в рамку данной компании
		_, err = r.enforcer.AddRoleForUserInDomain(strconv.Itoa(manager.Id), gpsm.ToString(), strconv.Itoa(userIdentity.DomainId))
		if err != nil {
			tx.Rollback()
			return projectModel.ProjectCreateModel{}, err
		}
	} else {
		// Получение id работника
		workerId = workers[len(workers)-1].Id
	}

	/* Процесс добавления информации о проекте в компанию */
	// Добавление информации о проекте
	query = fmt.Sprintf("INSERT INTO %s (uuid, data, created_at, updated_at, workers_id, companies_id) values ($1, $2, $3, $4, $5, $6);", tableConstant.CB_PROJECTS)

	fmt.Println("opa")
	// Добавление информации о проекте в БД
	projectUuid := uuid.NewV4()
	_, err = tx.Exec(query, projectUuid, projectModel.ProjectDataDbModel{
		Logo:        "",
		Title:       data.Title,
		Description: data.Description,
	}, time.Now(), time.Now(), workerId, company.Id)

	fmt.Println("opa")

	if err != nil {
		tx.Rollback()
		return projectModel.ProjectCreateModel{}, err
	}

	// Получение информации об объекте
	parentObject, err := r.object.Get("value", company.Uuid, true)
	if err != nil {
		tx.Rollback()
		return projectModel.ProjectCreateModel{}, err
	}

	// Сборка модели ресурса проекта
	resource := rbacModel.ResourceModel{
		ParentUuid:   &parentObject.Value,
		TypeResource: objectConstant.PROJECT,
		Resource: rbacModel.ResourceInfoModel{
			ResourceUuid: projectUuid.String(),
			Description:  fmt.Sprintf("Проект компании %s", company.Data.Title),
		},
	}

	// Добавление нового ресурса в систему
	_, err = r.object.AddResource(&resource, tx)
	if err != nil {
		tx.Rollback()
		return projectModel.ProjectCreateModel{}, err
	}

	policies := [][]string{
		{strconv.Itoa(manager.Id), strconv.Itoa(userIdentity.DomainId), projectUuid.String(), actionConstant.MODIFY},
		{strconv.Itoa(manager.Id), strconv.Itoa(userIdentity.DomainId), projectUuid.String(), actionConstant.READ},
		{strconv.Itoa(userIdentity.UserId), strconv.Itoa(userIdentity.DomainId), projectUuid.String(), actionConstant.DELETE},
		{strconv.Itoa(userIdentity.UserId), strconv.Itoa(userIdentity.DomainId), projectUuid.String(), actionConstant.MODIFY},
		{strconv.Itoa(userIdentity.UserId), strconv.Itoa(userIdentity.DomainId), projectUuid.String(), actionConstant.READ},
		{strconv.Itoa(userIdentity.UserId), strconv.Itoa(userIdentity.DomainId), projectUuid.String(), actionConstant.DELETE},
	}

	// Добавление пользователю прав для данного проекта
	_, err = r.enforcer.AddPolicies(policies)
	if err != nil {
		tx.Rollback()
		return projectModel.ProjectCreateModel{}, err
	}

	if err := tx.Commit(); err != nil {
		r.enforcer.RemovePolicies(policies)
		tx.Rollback()
		return projectModel.ProjectCreateModel{}, err
	}

	return projectModel.ProjectCreateModel{
		Logo:        data.Logo,
		Title:       data.Title,
		Description: data.Description,
		Manager:     data.Manager,
		CompanyUuid: projectUuid.String(),
	}, nil
}

/* Создание объекта проекта */
func (r *ProjectPostgres) CreateObject(
	userIdentity *user.UserIdentityModel,
	data objectModel.ObjectCreateModel,
) (objectModel.ObjectCreateModel, error) {
	project, err := r.GetProject(userIdentity.UserId, userIdentity.DomainId, projectModel.ProjectUuidModel{Uuid: data.ProjectUuid})
	if err != nil {
		return objectModel.ObjectCreateModel{}, errors.New(fmt.Sprintf("Проекта с идентификатором %s не существует", data.ProjectUuid))
	}

	tx, err := r.db.Begin()
	if err != nil {
		return objectModel.ObjectCreateModel{}, err
	}

	query := fmt.Sprintf("INSERT INTO %s (uuid, cb_projects_id, title, pattern, link, type, lat, lng, date_delivery, created_at, updated_at) values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11);", tableConstant.CB_ENTITIES)

	objectUuid := uuid.NewV4()
	_, err = tx.Exec(query,
		objectUuid, project.Id, data.Title,
		data.Pattern, data.Link, data.Type,
		data.Lat, data.Lng, data.DateDelivery,
		time.Now(), time.Now())

	if err != nil {
		tx.Rollback()
		return objectModel.ObjectCreateModel{}, err
	}

	if err := tx.Commit(); err != nil {
		tx.Rollback()
		return objectModel.ObjectCreateModel{}, err
	}

	return data.CreateModel(objectUuid.String()), nil
}

/* Удаление объекта */
func (r *ProjectPostgres) DeleteObject(userIdentity *user.UserIdentityModel, data objectModel.ObjectDeleteModel) (objectModel.ObjectDeleteModel, error) {
	userIdStr := strconv.Itoa(userIdentity.UserId)
	domainIdStr := strconv.Itoa(userIdentity.DomainId)

	// Проверка доступа
	access, err := r.enforcer.Enforce(userIdStr, domainIdStr, data.ProjectUuid, actionConstant.MODIFY)
	if err != nil {
		return objectModel.ObjectDeleteModel{}, err
	}
	if !access {
		accessAdmin, err := r.enforcer.Enforce(userIdStr, domainIdStr, data.CompanyUuid, actionConstant.MODIFY)
		if err != nil {
			return objectModel.ObjectDeleteModel{}, err
		}

		if !accessAdmin {
			return objectModel.ObjectDeleteModel{}, errors.New("Ошибка: нет доступа!")
		}
	}

	// Информация об объекте
	entity, err := r.entity.Get("uuid", data.Uuid, false)
	if err != nil {
		return objectModel.ObjectDeleteModel{}, err
	}

	// Пути для файлов, которые будут удалены
	filepaths := make([]string, 0)

	tx, err := r.db.Begin()
	if err != nil {
		return objectModel.ObjectDeleteModel{}, err
	}

	// Определение всех квартир, которые принадлежат данному объекту
	apartments, err := r.apartment.GetAll("cb_entities_id", entity.Id, false)
	if err != nil {
		tx.Rollback()
		return objectModel.ObjectDeleteModel{}, err
	}

	for _, apartment := range apartments {
		// Получение всех изображений квартир
		images, err := r.apartment.GetImagesAll("cb_apartments_id", apartment.Id, false)
		if err != nil {
			tx.Rollback()
			return objectModel.ObjectDeleteModel{}, err
		}

		// Удаление изображений
		for _, image := range images {
			// Добавление пути к изображениям квартир в общий массив
			filepaths = append(filepaths, image.Filepath)

			if _, err := r.apartment.DeleteImage("id", image.Id, tx); err != nil {
				tx.Rollback()
				return objectModel.ObjectDeleteModel{}, err
			}
		}

		// Удаление записи об квартире
		if _, err = r.apartment.Delete("id", apartment.Id, tx); err != nil {
			tx.Rollback()
			return objectModel.ObjectDeleteModel{}, err
		}
	}

	// Получение изображений объекта
	images, err := r.entity.GetImagesAll("cb_entities_id", entity.Id, false)
	if err != nil {
		tx.Rollback()
		return objectModel.ObjectDeleteModel{}, err
	}

	// Удаление изображений
	for _, image := range images {
		filepaths = append(filepaths, image.Filepath)
		if _, err := r.entity.DeleteImage("id", image.Id, tx); err != nil {
			tx.Rollback()
			return objectModel.ObjectDeleteModel{}, err
		}
	}

	// Удаление информации об объекте
	if _, err = r.entity.Delete("id", entity.Id, tx); err != nil {
		tx.Rollback()
		return objectModel.ObjectDeleteModel{}, err
	}

	err = tx.Commit()
	if err != nil {
		tx.Rollback()
		return objectModel.ObjectDeleteModel{}, err
	}

	// Удаление всех файлов проекта
	for _, filepath := range filepaths {
		if _, err := os.Stat(filepath); err == nil {
			if err = os.Remove(filepath); err != nil {
				return objectModel.ObjectDeleteModel{}, err
			}
		}
	}

	return data, nil
}

/* Удаление квартиры объекта */
func (r *ProjectPostgres) DeleteApartment(userIdentity *user.UserIdentityModel, data apartmentModel.ApartmentDeleteModel) (apartmentModel.ApartmentDeleteModel, error) {
	userIdStr := strconv.Itoa(userIdentity.UserId)
	domainIdStr := strconv.Itoa(userIdentity.DomainId)

	// Проверка доступа
	access, err := r.enforcer.Enforce(userIdStr, domainIdStr, data.ProjectUuid, actionConstant.MODIFY)
	if err != nil {
		return apartmentModel.ApartmentDeleteModel{}, err
	}
	if !access {
		accessAdmin, err := r.enforcer.Enforce(userIdStr, domainIdStr, data.CompanyUuid, actionConstant.MODIFY)
		if err != nil {
			return apartmentModel.ApartmentDeleteModel{}, err
		}

		if !accessAdmin {
			return apartmentModel.ApartmentDeleteModel{}, errors.New("Ошибка: нет доступа!")
		}
	}

	// Информация о квартире
	apartment, err := r.apartment.Get("uuid", data.Uuid, false)
	if err != nil {
		return apartmentModel.ApartmentDeleteModel{}, err
	}

	// Пути к файлам для их удаления
	filepaths := make([]string, 0)
	tx, err := r.db.Begin()
	if err != nil {
		return apartmentModel.ApartmentDeleteModel{}, err
	}

	images, err := r.apartment.GetImagesAll("cb_apartments_id", apartment.Id, false)
	if err != nil {
		tx.Rollback()
		return apartmentModel.ApartmentDeleteModel{}, err
	}

	// Удаление изображений
	for _, image := range images {
		filepaths = append(filepaths, image.Filepath)
		if _, err := r.apartment.DeleteImage("id", image.Id, tx); err != nil {
			tx.Rollback()
			return apartmentModel.ApartmentDeleteModel{}, err
		}
	}

	// Удаление записи о квартире
	if _, err = r.apartment.Delete("id", apartment.Id, tx); err != nil {
		tx.Rollback()
		return apartmentModel.ApartmentDeleteModel{}, err
	}

	err = tx.Commit()
	if err != nil {
		tx.Rollback()
		return apartmentModel.ApartmentDeleteModel{}, err
	}

	// Удаление всех файлов проекта
	for _, filepath := range filepaths {
		if _, err := os.Stat(filepath); err == nil {
			if err := os.Remove(filepath); err != nil {
				return apartmentModel.ApartmentDeleteModel{}, err
			}
		}
	}

	return data, nil
}

/* Изменение объекта проекта */
func (r *ProjectPostgres) EditObject(
	userIdentity *user.UserIdentityModel,
	data objectModel.ObjectUpdateModel,
) (objectModel.ObjectUpdateModel, error) {
	userIdStr := strconv.Itoa(userIdentity.UserId)
	domainIdStr := strconv.Itoa(userIdentity.DomainId)

	// Проверка доступа
	access, err := r.enforcer.Enforce(userIdStr, domainIdStr, data.ProjectUuid, actionConstant.MODIFY)
	if err != nil {
		return objectModel.ObjectUpdateModel{}, err
	}
	if !access {
		accessAdmin, err := r.enforcer.Enforce(userIdStr, domainIdStr, data.ProjectUuid, actionConstant.MODIFY)
		if err != nil {
			return objectModel.ObjectUpdateModel{}, err
		}

		if !accessAdmin {
			return objectModel.ObjectUpdateModel{}, errors.New("Ошибка: нет доступа!")
		}
	}

	tx, err := r.db.Begin()
	if err != nil {
		return objectModel.ObjectUpdateModel{}, err
	}

	// Обновление данных о проекте
	query := fmt.Sprintf("UPDATE %s SET title = $1, link = $2, lat = $3, lng = $4, date_delivery = $5 WHERE uuid = $6", tableConstant.CB_ENTITIES)
	_, err = tx.Exec(query, data.Title, data.Link, data.Lat, data.Lng, data.DateDelivery, data.Uuid)

	if err != nil {
		tx.Rollback()
		return objectModel.ObjectUpdateModel{}, err
	}

	if err := tx.Commit(); err != nil {
		tx.Rollback()
		return objectModel.ObjectUpdateModel{}, err
	}

	return data, nil
}

/* Добавление нового изображения объекту */
func (r *ProjectPostgres) AddImageObject(userIdentity *user.UserIdentityModel, data objectModel.ObjectImgModel) (objectModel.ObjectImgModel, error) {
	entity, err := r.entity.Get("uuid", data.Uuid, true)
	if err != nil {
		return objectModel.ObjectImgModel{}, err
	}

	tx, err := r.db.Begin()
	if err != nil {
		return objectModel.ObjectImgModel{}, err
	}

	query := fmt.Sprintf("INSERT INTO %s (cb_entities_id, filename, filepath, ext, created_at, updated_at) values ($1, $2, $3, $4, $5, $6);", tableConstant.CB_ENTITIES_IMAGES)

	_, err = r.db.Exec(query, entity.Id, data.Filename, data.Filepath, data.Ext, time.Now(), time.Now())
	if err != nil {
		tx.Rollback()
		return objectModel.ObjectImgModel{}, err
	}

	err = tx.Commit()
	if err != nil {
		tx.Rollback()
		return objectModel.ObjectImgModel{}, err
	}

	return data, nil
}

/* Удаление существующего изображения объекта */
func (r *ProjectPostgres) DeleteImageObject(userIdentity *user.UserIdentityModel, data objectModel.ObjectImgUuidModel) (objectModel.ObjectImgUuidModel, error) {
	userIdStr := strconv.Itoa(userIdentity.UserId)
	domainIdStr := strconv.Itoa(userIdentity.DomainId)

	// Проверка доступа
	access, err := r.enforcer.Enforce(userIdStr, domainIdStr, data.ProjectUuid, actionConstant.MODIFY)
	if err != nil {
		return objectModel.ObjectImgUuidModel{}, err
	}
	if !access {
		accessAdmin, err := r.enforcer.Enforce(userIdStr, domainIdStr, data.ProjectUuid, actionConstant.MODIFY)
		if err != nil {
			return objectModel.ObjectImgUuidModel{}, err
		}

		if !accessAdmin {
			return objectModel.ObjectImgUuidModel{}, errors.New("Ошибка: нет доступа!")
		}
	}

	// Получение изображения из БД
	image, err := r.entity.GetImage("filename", data.ImageUuid, false)
	if err != nil {
		return objectModel.ObjectImgUuidModel{}, err
	}

	// Проверка полученного изображения
	if image == nil {
		return objectModel.ObjectImgUuidModel{}, nil
	}

	tx, err := r.db.Begin()
	if err != nil {
		return objectModel.ObjectImgUuidModel{}, err
	}

	// Удаление записи изображения
	if _, err = r.entity.DeleteImage("filename", data.ImageUuid, tx); err != nil {
		tx.Rollback()
		return objectModel.ObjectImgUuidModel{}, err
	}

	// Удаление файла изображения
	err = os.Remove(image.Filepath)
	if err != nil {
		tx.Rollback()
		return objectModel.ObjectImgUuidModel{}, err
	}

	// Сохранение результатов
	err = tx.Commit()
	if err != nil {
		tx.Rollback()
		return objectModel.ObjectImgUuidModel{}, err
	}

	return data, nil
}

/* Получение информации об одном проекте */
func (r *ProjectPostgres) GetProject(userId, domainId int, data projectModel.ProjectUuidModel) (projectModel.ProjectLowInfoModel, error) {
	var project projectModel.ProjectLowInfoModel

	query := fmt.Sprintf("SELECT id, uuid, data, created_at FROM %s tl WHERE tl.uuid = $1 LIMIT 1", tableConstant.CB_PROJECTS)

	err := r.db.Get(&project, query, data.Uuid)
	if err != nil {
		return projectModel.ProjectLowInfoModel{}, err
	}

	return project, nil
}

/* Получение информации обо всех проектах */
func (r *ProjectPostgres) GetProjects(userId, domainId int, data projectModel.ProjectCountModel) (projectModel.ProjectAnyCountModel, error) {
	// Формирование запроса на получение идентификатора компании
	query := fmt.Sprintf("SELECT id FROM %s WHERE uuid=$1", tableConstant.CB_COMPANIES)
	var companyId int

	row := r.db.QueryRow(query, data.Uuid)
	if err := row.Scan(&companyId); err != nil {
		return projectModel.ProjectAnyCountModel{}, err
	}

	var projects []projectModel.ProjectLowInfoModel
	sum := (data.Count + data.Limit)

	query = fmt.Sprintf("SELECT id, uuid, data, created_at FROM %s tl WHERE tl.companies_id = $1", tableConstant.CB_PROJECTS)
	err := r.db.Select(&projects, query, companyId)
	if err != nil {
		return projectModel.ProjectAnyCountModel{}, err
	}

	for index, item := range projects {
		var entities []objectModel.EntityModel
		query = fmt.Sprintf("SELECT * FROM %s tl WHERE tl.cb_projects_id = $1", tableConstant.CB_ENTITIES)
		err := r.db.Select(&entities, query, item.Id)
		if err != nil {
			return projectModel.ProjectAnyCountModel{}, err
		}

		for subIndex, subItem := range entities {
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
		}

		projects[index].Objects = make([]objectModel.EntityModel, 0)
		projects[index].Objects = append(projects[index].Objects, entities...)
	}

	sort.SliceStable(projects, func(i, j int) bool {
		return projects[i].CreatedAt.After(projects[j].CreatedAt)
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

func (r *ProjectPostgres) GetProjectManagers(userId, domainId int, data projectModel.ProjectCountModel) (projectModel.ProjectAnyCountModel, error) {
	query := fmt.Sprintf("SELECT id FROM %s WHERE uuid=$1", tableConstant.CB_COMPANIES)
	var companyId int

	row := r.db.QueryRow(query, data.Uuid)
	if err := row.Scan(&companyId); err != nil {
		return projectModel.ProjectAnyCountModel{}, err
	}

	var projects []projectModel.ProjectLowInfoModel
	sum := (data.Count + data.Limit)

	query = fmt.Sprintf("SELECT uuid, data, created_at FROM %s tl WHERE tl.companies_id = $1 LIMIT $2", tableConstant.CB_PROJECTS)
	err := r.db.Select(&projects, query, companyId, sum)
	if err != nil {
		return projectModel.ProjectAnyCountModel{}, err
	}

	sort.SliceStable(projects, func(i, j int) bool {
		return projects[i].CreatedAt.After(projects[j].CreatedAt)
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

func (r *ProjectPostgres) GetByWorker(id int, check bool) ([]projectModel.ProjectDbModel, error) {
	var projects []projectModel.ProjectDbModel
	query := fmt.Sprintf(
		`SELECT c.* FROM %s c
		INNER JOIN %s w ON c.id = w.companies_id
		WHERE w.id = $1;`,
		tableConstant.CB_COMPANIES,
		tableConstant.CB_WORKERS,
	)

	var err error
	err = r.db.Select(&projects, query, id)

	if len(projects) <= 0 && check {
		return projects, errors.New(fmt.Sprintf("Ошибка: компаний по запросу id:%d не найдено!", id))
	}

	return projects, err
}

/* Метод получения информационного ресурса из системы */
func (r *ProjectPostgres) Get(column string, value interface{}, check bool) (*projectModel.ProjectDbModel, error) {
	var objects []projectModel.ProjectDbModel
	query := fmt.Sprintf("SELECT id, uuid, data, workers_id, companies_id FROM %s WHERE %s=$1", tableConstant.CB_PROJECTS, column)

	var err error
	switch value.(type) {
	case int:
		err = r.db.Select(&objects, query, value.(int))
		break
	case string:
		err = r.db.Select(&objects, query, value.(string))
		break
	}
	if err != nil {
		return nil, err
	}

	if len(objects) <= 0 {
		if check {
			return nil, errors.New(fmt.Sprintf("Ошибка: проекта по запросу %s:%s не найдено!", column, value))
		}
		return nil, nil
	}

	return &objects[len(objects)-1], err
}

/* Удаление записи о проекте */
func (r *ProjectPostgres) Delete(column string, value interface{}, tx *sql.Tx) (bool, error) {
	query := fmt.Sprintf(`DELETE FROM %s WHERE %s = $1`, tableConstant.CB_PROJECTS, column)
	_, err := tx.Exec(query, value)

	return err != nil, err
}

/* Измененеи изображения проекта */
func (r *ProjectPostgres) ProjectUpdateImage(userId, domainId int, data projectModel.ProjectImgModel) (projectModel.ProjectImgModel, error) {
	tx, err := r.db.Begin()
	if err != nil {
		return projectModel.ProjectImgModel{}, err
	}

	userIdStr := strconv.Itoa(userId)
	domainIdStr := strconv.Itoa(domainId)

	// Проверка доступа
	access, err := r.enforcer.Enforce(userIdStr, domainIdStr, data.Uuid, actionConstant.MODIFY)
	if err != nil {
		return projectModel.ProjectImgModel{}, err
	}
	if !access {
		accessAdmin, err := r.enforcer.Enforce(userIdStr, domainIdStr, data.Uuid, actionConstant.MODIFY)
		if err != nil {
			return projectModel.ProjectImgModel{}, err
		}

		if !accessAdmin {
			return projectModel.ProjectImgModel{}, errors.New("Ошибка: нет доступа!")
		}
	}

	// Обновление изображения проекта
	query := fmt.Sprintf(`UPDATE %s tl SET data = jsonb_set(data, '{logo}', to_jsonb($1::text), true) WHERE tl.uuid = $2`, tableConstant.CB_PROJECTS)

	_, err = r.db.Exec(query, data.Filepath, data.Uuid)
	if err != nil {
		tx.Rollback()
		return projectModel.ProjectImgModel{}, err
	}

	err = tx.Commit()
	if err != nil {
		tx.Rollback()
		return projectModel.ProjectImgModel{}, err
	}

	return data, nil
}

/* Обновление информации о проекте */
func (r *ProjectPostgres) ProjectUpdate(user userModel.UserIdentityModel, data projectModel.ProjectUpdateModel) (projectModel.ProjectUpdateModel, error) {
	userIdStr := strconv.Itoa(user.UserId)
	domainIdStr := strconv.Itoa(user.DomainId)

	// Проверка доступа
	access, err := r.enforcer.Enforce(userIdStr, domainIdStr, data.Uuid, actionConstant.MODIFY)
	if err != nil {
		return projectModel.ProjectUpdateModel{}, err
	}
	if !access {
		accessAdmin, err := r.enforcer.Enforce(userIdStr, domainIdStr, data.Uuid, actionConstant.MODIFY)
		if err != nil {
			return projectModel.ProjectUpdateModel{}, err
		}

		if !accessAdmin {
			return projectModel.ProjectUpdateModel{}, errors.New("Ошибка: нет доступа!")
		}
	}

	var projectInfo []projectModel.ProjectLowInfoModel
	query := fmt.Sprintf("SELECT uuid, data, created_at FROM %s WHERE uuid=$1 LIMIT 1", tableConstant.CB_PROJECTS)

	err = r.db.Select(&projectInfo, query, data.Uuid)
	if err != nil {
		return projectModel.ProjectUpdateModel{}, err
	}

	if len(projectInfo) == 0 {
		return projectModel.ProjectUpdateModel{}, errors.New("Ошибка: не найдено информации о проектах")
	}

	projectInfo[len(projectInfo)-1].Data.Description = data.Description
	projectInfo[len(projectInfo)-1].Data.Title = data.Title

	query = fmt.Sprintf("UPDATE %s tl SET data=$1 WHERE tl.uuid=$2", tableConstant.CB_PROJECTS)

	tx, err := r.db.Begin()
	if err != nil {
		return projectModel.ProjectUpdateModel{}, err
	}

	_, err = tx.Exec(query, projectInfo[len(projectInfo)-1].Data, data.Uuid)
	if err != nil {
		tx.Rollback()
		return projectModel.ProjectUpdateModel{}, err
	}

	err = tx.Commit()
	if err != nil {
		tx.Rollback()
		return projectModel.ProjectUpdateModel{}, err
	}

	return data, nil
}

/* Создание новой квартиры */
func (r *ProjectPostgres) CreateApartment(userIdentity *user.UserIdentityModel, data apartmentModel.ApartmentCreateModel) (apartmentModel.ApartmentCreateModel, error) {
	entity, err := r.entity.Get("uuid", data.ObjectUuid, true)
	if err != nil {
		return apartmentModel.ApartmentCreateModel{}, errors.New(fmt.Sprintf("Объекта с идентификатором %s не существует", data.ObjectUuid))
	}

	tx, err := r.db.Begin()
	if err != nil {
		return apartmentModel.ApartmentCreateModel{}, err
	}

	query := fmt.Sprintf(`INSERT INTO %s (uuid, cb_entities_id, title, description, price_km, price_all, address, created_at, updated_at) 
	values ($1, $2, $3, $4, $5, $6, $7, $8, $9);`, tableConstant.CB_APARTMENTS)

	entityUuid := uuid.NewV4()
	_, err = tx.Exec(query,
		entityUuid, entity.Id,
		data.Title, data.Description,
		data.PriceKm, data.PriceAll,
		data.Address,
		time.Now(), time.Now())

	if err != nil {
		tx.Rollback()
		return apartmentModel.ApartmentCreateModel{}, err
	}

	if err := tx.Commit(); err != nil {
		tx.Rollback()
		return apartmentModel.ApartmentCreateModel{}, err
	}

	return data.CreateModel(entityUuid.String()), nil
}

/* Добавление изображения для квартиры */
func (r *ProjectPostgres) AddImageApartment(userIdentity *user.UserIdentityModel, data apartmentModel.ApartmentImgModel) (apartmentModel.ApartmentImgModel, error) {
	apartment, err := r.apartment.Get("uuid", data.Uuid, true)
	if err != nil {
		return apartmentModel.ApartmentImgModel{}, err
	}

	tx, err := r.db.Begin()
	if err != nil {
		return apartmentModel.ApartmentImgModel{}, err
	}

	query := fmt.Sprintf("INSERT INTO %s (cb_apartments_id, filename, filepath, ext, created_at, updated_at) values ($1, $2, $3, $4, $5, $6);", tableConstant.CB_APARTMENTS_IMAGES)

	_, err = r.db.Exec(query, apartment.Id, data.Filename, data.Filepath, data.Ext, time.Now(), time.Now())
	if err != nil {
		tx.Rollback()
		return apartmentModel.ApartmentImgModel{}, err
	}

	err = tx.Commit()
	if err != nil {
		tx.Rollback()
		return apartmentModel.ApartmentImgModel{}, err
	}

	return data, nil
}

/* Обновление данных квартиры */
func (r *ProjectPostgres) UpdateApartment(userIdentity *user.UserIdentityModel, data apartmentModel.ApartmentUpdateModel) (apartmentModel.ApartmentUpdateModel, error) {
	entity, err := r.entity.Get("uuid", data.ObjectUuid, true)
	if err != nil {
		return apartmentModel.ApartmentUpdateModel{}, errors.New(fmt.Sprintf("Объекта с идентификатором %s не существует", data.ObjectUuid))
	}

	tx, err := r.db.Begin()
	if err != nil {
		return apartmentModel.ApartmentUpdateModel{}, err
	}

	query := fmt.Sprintf("UPDATE %s SET title=$1, description=$2, price_km=$3, price_all=$4, address=$5 WHERE uuid=$6 AND cb_entities_id=$7", tableConstant.CB_APARTMENTS)

	_, err = tx.Exec(query,
		data.Title, data.Description,
		data.PriceKm, data.PriceAll,
		data.Address,
		data.Uuid, entity.Id)

	if err != nil {
		tx.Rollback()
		return apartmentModel.ApartmentUpdateModel{}, err
	}

	if err := tx.Commit(); err != nil {
		tx.Rollback()
		return apartmentModel.ApartmentUpdateModel{}, err
	}

	return data, nil
}

/* Удаление изображения квартиры */
func (r *ProjectPostgres) DeleteImageApartment(userIdentity *user.UserIdentityModel, data apartmentModel.ApartmentImgUuidModel) (apartmentModel.ApartmentImgUuidModel, error) {
	userIdStr := strconv.Itoa(userIdentity.UserId)
	domainIdStr := strconv.Itoa(userIdentity.DomainId)

	// Проверка доступа
	access, err := r.enforcer.Enforce(userIdStr, domainIdStr, data.ProjectUuid, actionConstant.MODIFY)
	if err != nil {
		return apartmentModel.ApartmentImgUuidModel{}, err
	}
	if !access {
		accessAdmin, err := r.enforcer.Enforce(userIdStr, domainIdStr, data.CompanyUuid, actionConstant.MODIFY)
		if err != nil {
			return apartmentModel.ApartmentImgUuidModel{}, err
		}

		if !accessAdmin {
			return apartmentModel.ApartmentImgUuidModel{}, errors.New("Ошибка: нет доступа!")
		}
	}

	// Получение изображения из БД
	image, err := r.apartment.GetImage("filename", data.ImageUuid, false)
	if err != nil {
		return apartmentModel.ApartmentImgUuidModel{}, err
	}

	// Проверка полученного изображения
	if image == nil {
		return apartmentModel.ApartmentImgUuidModel{}, nil
	}

	tx, err := r.db.Begin()
	if err != nil {
		return apartmentModel.ApartmentImgUuidModel{}, err
	}

	// Удаление записи изображения
	if _, err = r.apartment.DeleteImage("filename", data.ImageUuid, tx); err != nil {
		tx.Rollback()
		return apartmentModel.ApartmentImgUuidModel{}, err
	}

	// Удаление файла изображения
	err = os.Remove(image.Filepath)
	if err != nil {
		tx.Rollback()
		return apartmentModel.ApartmentImgUuidModel{}, err
	}

	// Сохранение результатов
	err = tx.Commit()
	if err != nil {
		tx.Rollback()
		return apartmentModel.ApartmentImgUuidModel{}, err
	}

	return data, nil
}
