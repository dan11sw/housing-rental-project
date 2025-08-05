package user

import "time"

type MapFilterModel struct {
	TypeStructure string `json:"type_structure"`
	TitleCompany  string `json:"title_company"`
	MinPrice      int    `json:"min_price"`
	MaxPrice      int    `json:"max_price"`
}

type MapFilterGetResponse struct {
	Objects []EntityModel `json:"objects"`
}

/* Информация о объекте */
type EntityModel struct {
	Id              int       `json:"id" binding:"required" db:"id"`
	ProjectsId      int       `json:"cb_projects_id" binding:"required" db:"cb_projects_id"`
	Uuid            *string   `json:"uuid" binding:"required" db:"uuid"`
	Title           string    `json:"title" binding:"required" db:"title"`
	Link            string    `json:"link" binding:"required" db:"link"`
	Pattern         string    `json:"pattern" binding:"required" db:"pattern"`
	Type            string    `json:"type" binding:"required" db:"type"`
	Lat             float64   `json:"lat" binding:"required" db:"lat"`
	Lng             float64   `json:"lng" binding:"required" db:"lng"`
	DateDelivery    string    `json:"date_delivery" binding:"required" db:"date_delivery"`
	CreatedAt       time.Time `json:"created_at" binding:"required" db:"created_at"`
	UpdatedAt       time.Time `json:"updated_at" binding:"required" db:"updated_at"`
	AvgPrice        int       `json:"avg_price" db:"avg_price"`
	CountApartments int       `json:"count_apartments" db:"count_apartments"`

	Images []EntityImageModel `json:"images"`
}

type EntityImageModel struct {
	Id       int    `json:"id" binding:"required" db:"id"`
	Filepath string `json:"filepath" binding:"required" db:"filepath"`
}
