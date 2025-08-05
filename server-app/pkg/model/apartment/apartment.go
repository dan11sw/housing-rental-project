package apartment

import "time"

type ApartmentUuidModel struct {
	Uuid string `json:"uuid" binding:"required"`
}

type ApartmentImgUuidModel struct {
	ProjectUuid string `json:"project_uuid" binding:"required"`
	CompanyUuid string `json:"company_uuid" binding:"required"`
	ImageUuid   string `json:"image_uuid" binding:"required"`
}

type ApartmentModel struct {
	Id          int       `json:"id" binding:"required" db:"id"`
	ObjectsId   int       `json:"cb_entities_id" binding:"required" db:"cb_entities_id"`
	Uuid        *string   `json:"uuid" binding:"required" db:"uuid"`
	Title       string    `json:"title" binding:"required" db:"title"`
	Description string    `json:"description" binding:"required" db:"description"`
	PriceAll    int       `json:"price_all" binding:"required" db:"price_all"`
	PriceKm     int       `json:"price_km" binding:"required" db:"price_km"`
	Address     string    `json:"address" binding:"required" db:"address"`
	CreatedAt   time.Time `json:"created_at" binding:"required" db:"created_at"`
	UpdatedAt   time.Time `json:"updated_at" binding:"required" db:"updated_at"`

	Images  []ApartmentImageModel `json:"images"`
	Manager *ManagerModel         `json:"manager"`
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

type ApartmentImageModel struct {
	Id       int    `json:"id" binding:"required" db:"id"`
	Filepath string `json:"filepath" binding:"required" db:"filepath"`
}

/* Модель данных для удаления квартиры */
type ApartmentDeleteModel struct {
	Uuid        string `json:"uuid"`
	ObjectUuid  string `json:"object_uuid"`
	ProjectUuid string `json:"project_uuid"`
	CompanyUuid string `json:"company_uuid"`
}

/* Модель данных для обновления квартиры */
type ApartmentUpdateModel struct {
	Uuid        string `json:"uuid"`
	ObjectUuid  string `json:"object_uuid" binding:"required"`
	Title       string `json:"title" binding:"required"`
	Description string `json:"description" binding:"required"`
	PriceAll    int    `json:"price_all" binding:"required"`
	PriceKm     int    `json:"price_km" binding:"required"`
	Address     string `json:"address" binding:"required"`
}

/* Модель данных для создания квартиры */
type ApartmentCreateModel struct {
	Uuid        *string `json:"uuid"`
	ObjectUuid  string  `json:"object_uuid" binding:"required"`
	Title       string  `json:"title" binding:"required"`
	Description string  `json:"description" binding:"required"`
	PriceAll    int     `json:"price_all" binding:"required"`
	PriceKm     int     `json:"price_km" binding:"required"`
	Address     string  `json:"address" binding:"required"`
}

/* Добавление UUID модели */
func (acm *ApartmentCreateModel) CreateModel(uuid string) ApartmentCreateModel {
	return ApartmentCreateModel{
		Uuid:        &uuid,
		ObjectUuid:  acm.ObjectUuid,
		Title:       acm.Title,
		Description: acm.Description,
		PriceAll:    acm.PriceAll,
		PriceKm:     acm.PriceKm,
		Address:     acm.Address,
	}
}

type ApartmentImgModel struct {
	Uuid     string `json:"uuid" binding:"required"`
	Filename string `json:"filename" binding:"required"`
	Filepath string `json:"filepath" binding:"required"`
	Ext      string `json:"ext" binding:"required"`
}
