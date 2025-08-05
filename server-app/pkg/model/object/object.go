package object

import (
	"database/sql/driver"
	"encoding/json"
	"errors"
	"fmt"
	"time"

	apartmentModel "main-server/pkg/model/apartment"
	"main-server/pkg/model/company"
)

type ObjectUuidModel struct {
	Uuid string `json:"uuid" binding:"required"`
}

type ObjectDeleteModel struct {
	Uuid        string `json:"uuid" binding:"required"`
	ProjectUuid string `json:"project_uuid" binding:"required"`
	CompanyUuid string `json:"company_uuid" binding:"required"`
}

type ObjectImgUuidModel struct {
	ProjectUuid string `json:"project_uuid" binding:"required"`
	ImageUuid   string `json:"image_uuid" binding:"required"`
}

type EntityModel struct {
	Id           int       `json:"id" binding:"required" db:"id"`
	ProjectsId   int       `json:"cb_projects_id" binding:"required" db:"cb_projects_id"`
	Uuid         *string   `json:"uuid" binding:"required" db:"uuid"`
	Title        string    `json:"title" binding:"required" db:"title"`
	Link         string    `json:"link" binding:"required" db:"link"`
	Pattern      string    `json:"pattern" binding:"required" db:"pattern"`
	Type         string    `json:"type" binding:"required" db:"type"`
	Lat          float64   `json:"lat" binding:"required" db:"lat"`
	Lng          float64   `json:"lng" binding:"required" db:"lng"`
	DateDelivery string    `json:"date_delivery" binding:"required" db:"date_delivery"`
	CreatedAt    time.Time `json:"created_at" binding:"required" db:"created_at"`
	UpdatedAt    time.Time `json:"updated_at" binding:"required" db:"updated_at"`

	Images     []EntityImageModel              `json:"images"`
	Apartments []apartmentModel.ApartmentModel `json:"apartments"`
	Project    *EProjectModel                  `json:"project"`
}

type EntityImageModel struct {
	Id       int    `json:"id" binding:"required" db:"id"`
	Filepath string `json:"filepath" binding:"required" db:"filepath"`
}

/* Модель данных о объекте */
type ObjectCreateModel struct {
	Uuid         *string `json:"uuid"`
	ProjectUuid  string  `json:"project_uuid" binding:"required"`
	Title        string  `json:"title" binding:"required"`
	Link         string  `json:"link" binding:"required"`
	Pattern      string  `json:"pattern"`
	Type         string  `json:"type"`
	Lat          float64 `json:"lat" binding:"required"`
	Lng          float64 `json:"lng" binding:"required"`
	DateDelivery string  `json:"date_delivery" binding:"required"`
}

/* Модель данных о объекте */
type ObjectUpdateModel struct {
	Uuid        string `json:"uuid"`
	ProjectUuid string `json:"project_uuid" binding:"required"`
	Title       string `json:"title" binding:"required"`
	Link        string `json:"link" binding:"required"`
	// Pattern      string  `json:"pattern"`
	// Type         string  `json:"type"`
	Lat          float64 `json:"lat" binding:"required"`
	Lng          float64 `json:"lng" binding:"required"`
	DateDelivery string  `json:"date_delivery" binding:"required"`
}

func (ocm *ObjectCreateModel) CreateModel(uuid string) ObjectCreateModel {
	return ObjectCreateModel{
		Uuid:         &uuid,
		ProjectUuid:  ocm.ProjectUuid,
		Title:        ocm.Title,
		Link:         ocm.Link,
		Pattern:      ocm.Pattern,
		Type:         ocm.Type,
		Lat:          ocm.Lat,
		Lng:          ocm.Lng,
		DateDelivery: ocm.DateDelivery,
	}
}

type ObjectImgModel struct {
	Uuid     string `json:"uuid" binding:"required"`
	Filename string `json:"filename" binding:"required"`
	Filepath string `json:"filepath" binding:"required"`
	Ext      string `json:"ext" binding:"required"`
}

/* Информация о проекте */
type EProjectModel struct {
	Id          int                      `json:"id" db:"id"`
	Uuid        string                   `json:"uuid" db:"uuid"`
	CompanyUuid string                   `json:"company_uuid" db:"company_uuid"`
	Data        ProjectDataDbModel       `json:"data" db:"data"`
	CompanyData company.CompanyDataModel `json:"company_data" db:"company_data"`
	CreatedAt   time.Time                `json:"created_at" db:"created_at"`
	UpdatedAt   time.Time                `json:"updated_at" db:"updated_at"`
	WorkersId   int                      `json:"workers_id" db:"workers_id"`
	CompaniesId int                      `json:"companies_id" db:"companies_id"`
	Manager     *ManagerModel            `json:"manager"`
}

type ManagerModel struct {
	Uuid       string `json:"uuid" db:"uuid"`
	Email      string `json:"email" db:"email"`
	Nickname   string `json:"nickname" db:"nickname"`
	Name       string `json:"name" db:"name"`
	Surname    string `json:"surname" db:"surname"`
	Patronymic string `json:"patronymic" db:"patronymic"`
	Avatar     string `json:"avatar" db:"avatar"`
}

/* Модель данных для парсинга data из из структуры ProjectDbModel */
type ProjectDataDbModel struct {
	Logo        string `json:"logo" db:"logo"`
	Title       string `json:"title" db:"title"`
	Description string `json:"description" db:"description"`
}

/* Переопределение метода для получения структуры из JSON-строки */
func (pdm *ProjectDataDbModel) Scan(value interface{}) error {
	switch v := value.(type) {
	case []byte:
		json.Unmarshal(v, &pdm)
		return nil
	case string:
		json.Unmarshal([]byte(v), &pdm)
		return nil
	default:
		return errors.New(fmt.Sprintf("Неподдерживаемый тип: %T", v))
	}
}

/* Переопределение метода для получения JSON-строки из структуры */
func (pdm ProjectDataDbModel) Value() (driver.Value, error) {
	return json.Marshal(&pdm)
}
