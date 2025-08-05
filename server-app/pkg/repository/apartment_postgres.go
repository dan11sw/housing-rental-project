package repository

import (
	"database/sql"
	"errors"
	"fmt"
	tableConstant "main-server/pkg/constant/table"
	apartmentModel "main-server/pkg/model/apartment"

	"github.com/jmoiron/sqlx"
)

type ApartmentPostgres struct {
	db *sqlx.DB
}

func NewApartmentPostgres(
	db *sqlx.DB,
) *ApartmentPostgres {
	return &ApartmentPostgres{
		db: db,
	}
}

/* Получение экземпляра квартиры */
func (r *ApartmentPostgres) Get(column string, value interface{}, check bool) (*apartmentModel.ApartmentModel, error) {
	var apartments []apartmentModel.ApartmentModel
	query := fmt.Sprintf("SELECT * FROM %s WHERE %s=$1", tableConstant.CB_APARTMENTS, column)

	var err error
	switch value.(type) {
	case int:
		err = r.db.Select(&apartments, query, value.(int))
		break
	case string:
		err = r.db.Select(&apartments, query, value.(string))
		break
	}

	if err != nil {
		return nil, err
	}

	if len(apartments) <= 0 {
		if check {
			return nil, errors.New(fmt.Sprintf("Ошибка: квартиры по запросу %s:%s не найдено!", column, value))
		}
		return nil, nil
	}

	return &apartments[len(apartments)-1], err
}

/* Получение списка экземпляров объекта квартиры */
func (r *ApartmentPostgres) GetAll(column string, value interface{}, check bool) ([]apartmentModel.ApartmentModel, error) {
	var apartments []apartmentModel.ApartmentModel
	query := fmt.Sprintf("SELECT * FROM %s WHERE %s=$1", tableConstant.CB_APARTMENTS, column)

	var err error
	switch value.(type) {
	case int:
		err = r.db.Select(&apartments, query, value.(int))
		break
	case string:
		err = r.db.Select(&apartments, query, value.(string))
		break
	}

	if err != nil {
		return nil, err
	}

	if len(apartments) <= 0 {
		if check {
			return nil, errors.New(fmt.Sprintf("Ошибка: квартиры по запросу %s:%s не найдено!", column, value))
		}
		return nil, nil
	}

	return apartments, err
}

/* Получение списка изображений квартиры */
func (r *ApartmentPostgres) GetImagesAll(column string, value interface{}, check bool) ([]apartmentModel.ApartmentImageModel, error) {
	var apartments []apartmentModel.ApartmentImageModel
	query := fmt.Sprintf("SELECT id, filepath FROM %s WHERE %s=$1", tableConstant.CB_APARTMENTS_IMAGES, column)

	var err error
	switch value.(type) {
	case int:
		err = r.db.Select(&apartments, query, value.(int))
		break
	case string:
		err = r.db.Select(&apartments, query, value.(string))
		break
	}

	if err != nil {
		return nil, err
	}

	if len(apartments) <= 0 {
		if check {
			return nil, errors.New(fmt.Sprintf("Ошибка: квартиры по запросу %s:%s не найдено!", column, value))
		}
		return nil, nil
	}

	return apartments, err
}

/* Получение изображения квартиры */
func (r *ApartmentPostgres) GetImage(column string, value interface{}, check bool) (*apartmentModel.ApartmentImageModel, error) {
	var apartments []apartmentModel.ApartmentImageModel
	query := fmt.Sprintf("SELECT id, filepath FROM %s WHERE %s=$1", tableConstant.CB_APARTMENTS_IMAGES, column)

	var err error
	switch value.(type) {
	case int:
		err = r.db.Select(&apartments, query, value.(int))
		break
	case string:
		err = r.db.Select(&apartments, query, value.(string))
		break
	}

	if err != nil {
		return nil, err
	}

	if len(apartments) <= 0 {
		if check {
			return nil, errors.New(fmt.Sprintf("Ошибка: квартиры по запросу %s:%s не найдено!", column, value))
		}
		return nil, nil
	}

	return &apartments[len(apartments)-1], err
}

/* Удаление записи об изображении квартиры */
func (r *ApartmentPostgres) DeleteImage(column string, value interface{}, tx *sql.Tx) (bool, error) {
	query := fmt.Sprintf(`DELETE FROM %s WHERE %s = $1`, tableConstant.CB_APARTMENTS_IMAGES, column)
	_, err := tx.Exec(query, value)

	return err != nil, err
}

/* Удаление записи о квартире */
func (r *ApartmentPostgres) Delete(column string, value interface{}, tx *sql.Tx) (bool, error) {
	query := fmt.Sprintf(`DELETE FROM %s WHERE %s = $1`, tableConstant.CB_APARTMENTS, column)
	_, err := tx.Exec(query, value)

	return err != nil, err
}
