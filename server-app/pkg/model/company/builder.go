package company

import "time"

type CompanyUuidModel struct {
	Uuid string `json:"uuid"`
}

type CompanyGetResponse struct {
	Uuid      string           `json:"uuid" db:"uuid"`
	Data      CompanyDataModel `json:"data" db:"data"`
	CreatedAt time.Time        `json:"created_at" db:"created_at"`
	UpdatedAt time.Time        `json:"updated_at" db:"updated_at"`
}

type CompanyCountModel struct {
	Limit int `json:"limit" binding:"required"`
	Count int `json:"count"`
}

type CompanyAnyCountModel struct {
	Companies []CompanyLowInfoModel `json:"companies" binding:"required"`
	Count     int                   `json:"count" binding:"required"`
}

type CompanyLowInfoModel struct {
	Id           int              `json:"id" db:"id"`
	Uuid         string           `json:"uuid" db:"uuid"`
	Data         CompanyDataModel `json:"data" db:"data"`
	CreatedAt    time.Time        `json:"created_at" db:"created_at"`
	UpdatedAt    time.Time        `json:"updated_at" db:"updated_at"`
	UsersId      int              `json:"users_id" db:"users_id"`
	CountObjects int              `json:"count_objects" db:"count_objects"`
}

type CompanyShortModel struct {
	Uuid  string `json:"uuid" db:"uuid"`
	Title string `json:"title" db:"title"`
}
