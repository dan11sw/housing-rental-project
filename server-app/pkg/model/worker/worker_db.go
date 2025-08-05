package worker

import (
	"database/sql/driver"
	"encoding/json"
	"errors"
	"fmt"
	"time"
)

type WorkerDbModel struct {
	Id          int               `json:"id" db:"id"`
	Uuid        string            `json:"uuid" db:"uuid"`
	Data        WorkerDataDbModel `json:"data" db:"data"`
	CreatedAt   time.Time         `json:"created_at" db:"created_at"`
	UpdatedAt   time.Time         `json:"updated_at" db:"updated_at"`
	UsersId     int               `json:"users_id" db:"users_id"`
	CompaniesId int               `json:"companies_id" db:"companies_id"`
}

type WorkerDataDbModel struct{}

/* Переопределение метода для получения структуры из JSON-строки */
func (pdm *WorkerDataDbModel) Scan(value interface{}) error {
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
func (pdm WorkerDataDbModel) Value() (driver.Value, error) {
	return json.Marshal(&pdm)
}
