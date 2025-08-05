package project

import (
	companyModel "main-server/pkg/model/company"
	objectModel "main-server/pkg/model/object"
	"time"
)

/* Модель данных о проекте */
type ProjectCreateModel struct {
	Logo        *string          `json:"logo"`
	CompanyUuid string           `json:"uuid" binding:"required"`
	Title       string           `json:"title" binding:"required"`
	Description string           `json:"description" binding:"required"`
	Manager     ManagerInfoModel `json:"manager" binding:"required"`
}

/* Модель данных при удалении проекта */
type ProjectDeleteModel struct {
	ProjectUuid string `json:"project_uuid" binding:"required"`
	CompanyUuid string `json:"company_uuid" binding:"required"`
}

/* Модель данных для обновления проекта */
type ProjectUpdateModel struct {
	Uuid        string `json:"uuid" binding:"required"`
	Title       string `json:"title" binding:"required"`
	Description string `json:"description" binding:"required"`
}

type ProjectImgModel struct {
	Filepath string `json:"filepath" binding:"required" db:"filepath"`
	Uuid     string `json:"uuid" binding:"required"`
}

type ProjectDataModel struct {
	Logo        *string          `json:"logo" db:"logo"`
	Title       string           `json:"title" binding:"required" db:"title"`
	Description string           `json:"description" binding:"required" db:"description"`
	Manager     ManagerInfoModel `json:"manager" binding:"required" db:"manager"`
}

type ProjectDbDataEx struct {
	Uuid      string           `json:"uuid" db:"uuid"`
	Data      ProjectDataModel `json:"data" db:"data"`
	CreatedAt time.Time        `json:"created_at" db:"created_at"`
}

type ProjectUuidModel struct {
	Uuid string `json:"uuid" binding:"required"`
}

type ProjectCountModel struct {
	Uuid  string `json:"uuid"`
	Limit int    `json:"limit" binding:"required"`
	Count int    `json:"count"`
}

type ProjectAnyCountModel struct {
	Projects []ProjectLowInfoModel `json:"projects" binding:"required"`
	Count    int                   `json:"count" binding:"required"`
}

/* Информация о проекте */
/* Расширенная модель данных (полная информация о проекте для чтения) */
type ProjectLowInfoModel struct {
	Id          int                           `json:"id" db:"id"`
	Uuid        string                        `json:"uuid" db:"uuid"`
	WorkersId   int                           `json:"workers_id" db:"workers_id"`
	CompanyUuid string                        `json:"company_uuid" db:"company_uuid"`
	Data        ProjectDataDbModel            `json:"data" db:"data"`
	CompanyData companyModel.CompanyDataModel `json:"company_data" db:"company_data"`
	CreatedAt   time.Time                     `json:"created_at" db:"created_at"`
	Objects     []objectModel.EntityModel     `json:"objects"`
	Manager     *ManagerModel                 `json:"manager"`
}
