package repository

import (
	"database/sql"
	"errors"
	"fmt"
	tableConstant "main-server/pkg/constant/table"
	objectModel "main-server/pkg/model/object"

	"github.com/jmoiron/sqlx"
)

type EntityPostgres struct {
	db *sqlx.DB
}

func NewEntityPostgres(
	db *sqlx.DB,
) *EntityPostgres {
	return &EntityPostgres{
		db: db,
	}
}

/* Получение экземпляра объекта */
func (r *EntityPostgres) Get(column string, value interface{}, check bool) (*objectModel.EntityModel, error) {
	var entities []objectModel.EntityModel
	query := fmt.Sprintf("SELECT * FROM %s WHERE %s=$1", tableConstant.CB_ENTITIES, column)

	var err error
	switch value.(type) {
	case int:
		err = r.db.Select(&entities, query, value.(int))
		break
	case string:
		err = r.db.Select(&entities, query, value.(string))
		break
	}

	if err != nil {
		return nil, err
	}

	if len(entities) <= 0 {
		if check {
			return nil, errors.New(fmt.Sprintf("Ошибка: объекта по запросу %s:%s не найдено!", column, value))
		}
		return nil, nil
	}

	return &entities[len(entities)-1], err
}

/* Получение списка экземпляров объекта */
func (r *EntityPostgres) GetAll(column string, value interface{}, check bool) ([]objectModel.EntityModel, error) {
	var entities []objectModel.EntityModel
	query := fmt.Sprintf("SELECT * FROM %s WHERE %s=$1", tableConstant.CB_ENTITIES, column)

	var err error
	switch value.(type) {
	case int:
		err = r.db.Select(&entities, query, value.(int))
		break
	case string:
		err = r.db.Select(&entities, query, value.(string))
		break
	}

	if err != nil {
		return nil, err
	}

	if len(entities) <= 0 {
		if check {
			return nil, errors.New(fmt.Sprintf("Ошибка: объектов по запросу %s:%s не найдено!", column, value))
		}
		return nil, nil
	}

	return entities, err
}

/* Получение списка изображений объектов */
func (r *EntityPostgres) GetImagesAll(column string, value interface{}, check bool) ([]objectModel.EntityImageModel, error) {
	var apartments []objectModel.EntityImageModel
	query := fmt.Sprintf("SELECT id, filepath FROM %s WHERE %s=$1", tableConstant.CB_ENTITIES_IMAGES, column)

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
			return nil, errors.New(fmt.Sprintf("Ошибка: объекта по запросу %s:%s не найдено!", column, value))
		}
		return nil, nil
	}

	return apartments, err
}

/* Получение изображения объекта */
func (r *EntityPostgres) GetImage(column string, value interface{}, check bool) (*objectModel.EntityImageModel, error) {
	var images []objectModel.EntityImageModel
	query := fmt.Sprintf("SELECT id, filepath FROM %s WHERE %s=$1", tableConstant.CB_ENTITIES_IMAGES, column)

	var err error
	switch value.(type) {
	case int:
		err = r.db.Select(&images, query, value.(int))
		break
	case string:
		err = r.db.Select(&images, query, value.(string))
		break
	}

	if err != nil {
		return nil, err
	}

	if len(images) <= 0 {
		if check {
			return nil, errors.New(fmt.Sprintf("Ошибка: изображения по запросу %s:%s не найдено!", column, value))
		}
		return nil, nil
	}

	return &images[len(images)-1], err
}

/* Удаление записи об изображении объекта */
func (r *EntityPostgres) DeleteImage(column string, value interface{}, tx *sql.Tx) (bool, error) {
	query := fmt.Sprintf(`DELETE FROM %s WHERE %s = $1`, tableConstant.CB_ENTITIES_IMAGES, column)
	_, err := tx.Exec(query, value)

	return err != nil, err
}

/* Удаление записи о объекте */
func (r *EntityPostgres) Delete(column string, value interface{}, tx *sql.Tx) (bool, error) {
	query := fmt.Sprintf(`DELETE FROM %s WHERE %s = $1`, tableConstant.CB_ENTITIES, column)
	_, err := tx.Exec(query, value)

	return err != nil, err
}
