package company

import baseModel "main-server/pkg/model/base"

/* Модель для получения лимитированной порции данных из списка компаний (input) */
type CompanyLimitModel struct {
	baseModel.LimitModel
}

/* Модель для получения лимитированной порции данных списка компаний (output) */
type CompanyListModel struct {
	Companies []CompanyDbModel `json:"companies" binding:"required"`
	Count     int              `json:"count" binding:"required"`
}
