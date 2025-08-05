package admin

import (
	"database/sql/driver"
	"encoding/json"
	"errors"
	"fmt"
)

/* Модель для компании */
type CompanyModel struct {
	Logo         string `json:"logo" binding:"required" db:"logo"`
	Title        string `json:"title" binding:"required" db:"title"`
	Description  string `json:"description" binding:"required" db:"description"`
	Phone        string `json:"phone" binding:"required" db:"phone"`
	Link         string `json:"link" binding:"required" db:"link"`
	EmailCompany string `json:"email_company" binding:"required" db:"email_company"`
	EmailAdmin   string `json:"email_admin" binding:"required" db:"email_admin"`
}

/* Переопределение метода для получения структуры из JSON-строки */
func (pdm *CompanyModel) Scan(value interface{}) error {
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
func (pdm CompanyModel) Value() (driver.Value, error) {
	return json.Marshal(&pdm)
}
