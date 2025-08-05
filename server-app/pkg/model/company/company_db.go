package company

import (
	"database/sql/driver"
	"encoding/json"
	"errors"
	"fmt"
	"time"
)

/*
 * Модели, использующиеся для взаимодействия с таблицей cb_companies
 */

/* Основная модель */
type CompanyDbModel struct {
	Id        int              `json:"id" db:"id"`
	Uuid      string           `json:"uuid" db:"uuid"`
	Data      CompanyDataModel `json:"data" db:"data"`
	CreatedAt time.Time        `json:"created_at" db:"created_at"`
	UpdatedAt time.Time        `json:"updated_at" db:"updated_at"`
	UsersId   int              `json:"users_id" db:"users_id"`
}

/* Модель для атрибута data из структуры CompanyDbModel */
type CompanyDataModel struct {
	Logo         string `json:"logo" binding:"required"`
	Title        string `json:"title" binding:"required"`
	Description  string `json:"description" binding:"required"`
	Phone        string `json:"phone" binding:"required"`
	Link         string `json:"link" binding:"required"`
	EmailCompany string `json:"email_company" binding:"required"`
	EmailAdmin   string `json:"email_admin" binding:"required"`
}

/* Переопределение метода для получения структуры из JSON-строки */
func (cdm *CompanyDataModel) Scan(value interface{}) error {
	switch v := value.(type) {
	case []byte:
		json.Unmarshal(v, &cdm)
		return nil
	case string:
		json.Unmarshal([]byte(v), &cdm)
		return nil
	default:
		return errors.New(fmt.Sprintf("Неподдерживаемый тип: %T", v))
	}
}

/* Переопределение метода для получения JSON-строки из структуры */
func (cdm CompanyDataModel) Value() (driver.Value, error) {
	return json.Marshal(&cdm)
}
