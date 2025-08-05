package company

import (
	pathConstant "main-server/pkg/constant/path"
	roleConstant "main-server/pkg/constant/role"
	utilContext "main-server/pkg/handler/util"
	apartmentModel "main-server/pkg/model/apartment"
	httpModel "main-server/pkg/model/http"
	objectModel "main-server/pkg/model/object"
	projectModel "main-server/pkg/model/project"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	uuid "github.com/satori/go.uuid"
)

// @Summary CreateProject
// @Tags API для взаимодействия с компаниями (управление проектами)
// @Description Создание нового проекта в компании
// @ID company-project-create
// @Accept  json
// @Produce  json
// @Param Authorization header string true "Токен доступа для текущего пользователя" example(Bearer access_token
// @Param input body projectModel.ProjectCreateModel true "credentials"
// @Success 200 {object} projectModel.ProjectCreateModel "data"
// @Failure 400,404 {object} httpModel.ResponseMessage
// @Failure 500 {object} httpModel.ResponseMessage
// @Failure default {object} httpModel.ResponseMessage
// @Router /company/project/create [post]
func (h *CompanyHandler) createProject(c *gin.Context) {
	_ = httpModel.ResponseMessage{Message: "заглушка"}

	var input projectModel.ProjectCreateModel
	if err := c.BindJSON(&input); err != nil {
		utilContext.NewErrorResponse(c, http.StatusInternalServerError, err.Error())
		return
	}

	// Получение пользовательскиъ данных
	userIdentity, err := utilContext.GetContextUserInfo(c)
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusForbidden, err.Error())
		return
	}

	// Проверка принадлежности пользователя к текущей компании в роли админа или менеджера
	if err := h.hasRolesWithSubject(
		userIdentity.UserId, userIdentity.DomainId,
		input.CompanyUuid,
		[]string{roleConstant.ROLE_BUILDER_ADMIN, roleConstant.ROLE_BUILDER_MANAGER},
	); err != nil {
		utilContext.NewErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	// Передача данных на слой сервисов
	data, err := h.services.Project.CreateProject(
		userIdentity,
		input,
	)

	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	c.JSON(http.StatusOK, data)
}

// @Summary DeleteProject
// @Tags API для взаимодействия с компаниями (управление проектами)
// @Description Создание нового проекта в компании
// @ID company-project-delete
// @Accept  json
// @Produce  json
// @Param Authorization header string true "Токен доступа для текущего пользователя" example(Bearer access_token)
// @Param input body projectModel.ProjectCreateModel true "credentials"
// @Success 200 {object} projectModel.ProjectCreateModel "data"
// @Failure 400,404 {object} httpModel.ResponseMessage
// @Failure 500 {object} httpModel.ResponseMessage
// @Failure default {object} httpModel.ResponseMessage
// @Router /company/project/delete [post]
func (h *CompanyHandler) deleteProject(c *gin.Context) {
	// Временная заглушка
	_ = httpModel.ResponseMessage{Message: "заглушка"}

	var input projectModel.ProjectDeleteModel

	if err := c.BindJSON(&input); err != nil {
		utilContext.NewErrorResponse(c, http.StatusInternalServerError, err.Error())
		return
	}

	userIdentity, err := utilContext.GetContextUserInfo(c)
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusForbidden, err.Error())
		return
	}

	if err := h.hasRolesWithSubject(
		userIdentity.UserId, userIdentity.DomainId,
		input.CompanyUuid,
		[]string{roleConstant.ROLE_BUILDER_ADMIN, roleConstant.ROLE_BUILDER_MANAGER},
	); err != nil {
		utilContext.NewErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	data, err := h.services.Project.DeleteProject(
		userIdentity,
		input,
	)
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	c.JSON(http.StatusOK, data)
}

// @Summary GetProject
// @Tags API для взаимодействия с компаниями (управление проектами)
// @Description Получение информации о конкретном проекте
// @ID company-project-get
// @Accept  json
// @Produce  json
// @Param Authorization header string true "Токен доступа для текущего пользователя" example(Bearer access_token
// @Param input body projectModel.ProjectUuidModel true "credentials"
// @Success 200 {object} projectModel.ProjectDbDataEx "data"
// @Failure 400,404 {object} httpModel.ResponseMessage
// @Failure 500 {object} httpModel.ResponseMessage
// @Failure default {object} httpModel.ResponseMessage
// @Router /company/project/get [post]
func (h *CompanyHandler) getProject(c *gin.Context) {
	var input projectModel.ProjectUuidModel

	if err := c.BindJSON(&input); err != nil {
		utilContext.NewErrorResponse(c, http.StatusInternalServerError, err.Error())
		return
	}

	userIdentity, err := utilContext.GetContextUserInfo(c)
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusForbidden, err.Error())
		return
	}

	data, err := h.services.Project.GetProject(userIdentity.UserId, userIdentity.DomainId, input)
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	c.JSON(http.StatusOK, data)
}

// @Summary GetProjects
// @Tags API для взаимодействия с компаниями (управление проектами)
// @Description Получение среза из общего числа проектов компании
// @ID company-project-get-all
// @Accept  json
// @Produce  json
// @Param Authorization header string true "Токен доступа для текущего пользователя" example(Bearer access_token
// @Param input body projectModel.ProjectCountModel true "credentials"
// @Success 200 {object} projectModel.ProjectAnyCountModel "data"
// @Failure 400,404 {object} httpModel.ResponseMessage
// @Failure 500 {object} httpModel.ResponseMessage
// @Failure default {object} httpModel.ResponseMessage
// @Router /company/project/get/all [post]
func (h *CompanyHandler) getProjects(c *gin.Context) {
	var input projectModel.ProjectCountModel

	if err := c.BindJSON(&input); err != nil {
		utilContext.NewErrorResponse(c, http.StatusInternalServerError, err.Error())
		return
	}

	userIdentity, err := utilContext.GetContextUserInfo(c)
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusForbidden, err.Error())
		return
	}

	data, err := h.services.Project.GetProjects(userIdentity.UserId, userIdentity.DomainId, input)
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	c.JSON(http.StatusOK, data)
}

// @Summary ProjectUpdateImage
// @Tags API для взаимодействия с компаниями (управление проектами)
// @Description Добавление нового логотипа проекта
// @ID company-project-add-logo
// @Accept  json
// @Produce  json
// @Param Authorization header string true "Токен доступа для текущего пользователя" example(Bearer access_token
// @Param logo query string true "logo"
// @Param uuid query string true "uuid"
// @Success 200 {object} projectModel.ProjectImgModel "data"
// @Failure 400,404 {object} httpModel.ResponseMessage
// @Failure 500 {object} httpModel.ResponseMessage
// @Failure default {object} httpModel.ResponseMessage
// @Router /company/project/update/image [post]
func (h *CompanyHandler) projectUpdateImage(c *gin.Context) {
	form, err := c.MultipartForm()
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusInternalServerError, err.Error())
		return
	}

	file := form.File["logo"]
	fileImg := file[len(file)-1]
	projectUuid := c.PostForm("uuid")

	newFilename := uuid.NewV4().String()
	filepath := pathConstant.PUBLIC_PROJECT + newFilename

	userIdentity, err := utilContext.GetContextUserInfo(c)
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusForbidden, err.Error())
		return
	}

	data, err := h.services.Project.ProjectUpdateImage(
		userIdentity.UserId,
		userIdentity.DomainId,
		projectModel.ProjectImgModel{
			Filepath: filepath,
			Uuid:     projectUuid,
		},
	)

	if err != nil {
		form.RemoveAll()
		utilContext.NewErrorResponse(c, http.StatusForbidden, err.Error())
		return
	}

	c.SaveUploadedFile(fileImg, filepath)
	c.JSON(http.StatusOK, data)
}

// @Summary ProjectUpdate
// @Tags API для взаимодействия с компаниями (управление проектами)
// @Description Обновление информации о проекте в компании
// @ID project-update
// @Accept  json
// @Produce  json
// @Param Authorization header string true "Токен доступа для текущего пользователя" example(Bearer access_token
// @Success 200 {object} projectModel.ProjectUpdateModel "data"
// @Failure 400,404 {object} httpModel.ResponseMessage
// @Failure 500 {object} httpModel.ResponseMessage
// @Failure default {object} httpModel.ResponseMessage
// @Router /company/project/update [post]
func (h *CompanyHandler) projectUpdate(c *gin.Context) {
	var input projectModel.ProjectUpdateModel

	if err := c.BindJSON(&input); err != nil {
		utilContext.NewErrorResponse(c, http.StatusInternalServerError, err.Error())
		return
	}

	userIdentity, err := utilContext.GetContextUserInfo(c)
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusForbidden, err.Error())
		return
	}

	data, err := h.services.Project.ProjectUpdate(
		*userIdentity,
		input,
	)

	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusForbidden, err.Error())
		return
	}

	c.JSON(http.StatusOK, data)
}

// @Summary CreateObject
// @Tags API для взаимодействия с компаниями (управление проектами)
// @Description Создание нового проекта в компании
// @ID company-project-object-create
// @Accept  json
// @Produce  json
// @Param Authorization header string true "Токен доступа для текущего пользователя" example(Bearer access_token
// @Param input body objectModel.ObjectCreateModel true "credentials"
// @Success 201 {object} objectModel.ObjectCreateModel "data"
// @Failure 400,404 {object} httpModel.ResponseMessage
// @Failure 500 {object} httpModel.ResponseMessage
// @Failure default {object} httpModel.ResponseMessage
// @Router /company/project/object/create [post]
func (h *CompanyHandler) createObject(c *gin.Context) {
	// Временная заглушка
	_ = httpModel.ResponseMessage{Message: "заглушка"}

	var input objectModel.ObjectCreateModel
	if err := c.BindJSON(&input); err != nil {
		utilContext.NewErrorResponse(c, http.StatusInternalServerError, err.Error())
		return
	}

	userIdentity, err := utilContext.GetContextUserInfo(c)
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusForbidden, err.Error())
		return
	}

	data, err := h.services.Project.CreateObject(
		userIdentity,
		input,
	)

	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	c.JSON(http.StatusCreated, data)
}

// @Summary EditObject
// @Tags API для взаимодействия с компаниями (управление проектами)
// @Description Создание нового проекта в компании
// @ID company-project-object-edit
// @Accept  json
// @Produce  json
// @Param Authorization header string true "Токен доступа для текущего пользователя" example(Bearer access_token
// @Param input body objectModel.ObjectCreateModel true "credentials"
// @Success 201 {object} objectModel.ObjectCreateModel "data"
// @Failure 400,404 {object} httpModel.ResponseMessage
// @Failure 500 {object} httpModel.ResponseMessage
// @Failure default {object} httpModel.ResponseMessage
// @Router /company/project/object/update [post]
func (h *CompanyHandler) editObject(c *gin.Context) {
	var input objectModel.ObjectUpdateModel
	if err := c.BindJSON(&input); err != nil {
		utilContext.NewErrorResponse(c, http.StatusInternalServerError, err.Error())
		return
	}

	userIdentity, err := utilContext.GetContextUserInfo(c)
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusForbidden, err.Error())
		return
	}

	data, err := h.services.Project.EditObject(
		userIdentity,
		input,
	)

	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	c.JSON(http.StatusCreated, data)
}

// @Summary DeleteObject
// @Tags API для взаимодействия с компаниями (управление проектами)
// @Description Создание нового проекта в компании
// @ID company-project-object-create
// @Accept  json
// @Produce  json
// @Param Authorization header string true "Токен доступа для текущего пользователя" example(Bearer access_token
// @Param input body objectModel.ObjectCreateModel true "credentials"
// @Success 201 {object} objectModel.ObjectCreateModel "data"
// @Failure 400,404 {object} httpModel.ResponseMessage
// @Failure 500 {object} httpModel.ResponseMessage
// @Failure default {object} httpModel.ResponseMessage
// @Router /company/project/object/delete [post]
func (h *CompanyHandler) deleteObject(c *gin.Context) {
	var input objectModel.ObjectDeleteModel
	if err := c.BindJSON(&input); err != nil {
		utilContext.NewErrorResponse(c, http.StatusInternalServerError, err.Error())
		return
	}

	userIdentity, err := utilContext.GetContextUserInfo(c)
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusForbidden, err.Error())
		return
	}

	data, err := h.services.Project.DeleteObject(
		userIdentity,
		input,
	)

	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	c.JSON(http.StatusCreated, data)
}

// @Summary AddImageObject
// @Tags API для взаимодействия с компаниями (управление проектами)
// @Description Добавление изображения объекту
// @ID company-project-object-add-image
// @Accept  json
// @Produce  json
// @Param Authorization header string true "Токен доступа для текущего пользователя" example(Bearer access_token
// @Param image query string true "image"
// @Param uuid query string true "uuid"
// @Success 200 {object} projectModel.ProjectImgModel "data"
// @Failure 400,404 {object} httpModel.ResponseMessage
// @Failure 500 {object} httpModel.ResponseMessage
// @Failure default {object} httpModel.ResponseMessage
// @Router /company/project/object/add/image [post]
func (h *CompanyHandler) addImageObject(c *gin.Context) {
	form, err := c.MultipartForm()
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusInternalServerError, err.Error())
		return
	}

	file := form.File["image"]
	fileImg := file[len(file)-1]
	objectUuid := c.PostForm("uuid")

	sFilename := strings.Split(fileImg.Filename, ".")

	newFilename := uuid.NewV4().String()
	filepath := pathConstant.PUBLIC_ENTITY + newFilename

	userIdentity, err := utilContext.GetContextUserInfo(c)
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusForbidden, err.Error())
		return
	}

	data, err := h.services.Project.AddImageObject(
		userIdentity,
		objectModel.ObjectImgModel{
			Uuid:     objectUuid,
			Filename: newFilename,
			Filepath: filepath,
			Ext:      sFilename[len(sFilename)-1],
		},
	)

	if err != nil {
		form.RemoveAll()
		utilContext.NewErrorResponse(c, http.StatusForbidden, err.Error())
		return
	}

	c.SaveUploadedFile(fileImg, filepath)
	c.JSON(http.StatusOK, data)
}

// @Summary DeleteImageObject
// @Tags API для взаимодействия с компаниями (управление проектами)
// @Description Добавление изображения объекту
// @ID company-project-object-add-image
// @Accept  json
// @Produce  json
// @Param Authorization header string true "Токен доступа для текущего пользователя" example(Bearer access_token
// @Param image query string true "image"
// @Param uuid query string true "uuid"
// @Success 200 {object} projectModel.ProjectImgModel "data"
// @Failure 400,404 {object} httpModel.ResponseMessage
// @Failure 500 {object} httpModel.ResponseMessage
// @Failure default {object} httpModel.ResponseMessage
// @Router /company/project/object/delete/image [post]
func (h *CompanyHandler) deleteImageObject(c *gin.Context) {
	var input objectModel.ObjectImgUuidModel
	if err := c.BindJSON(&input); err != nil {
		utilContext.NewErrorResponse(c, http.StatusInternalServerError, err.Error())
		return
	}

	userIdentity, err := utilContext.GetContextUserInfo(c)
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusForbidden, err.Error())
		return
	}

	data, err := h.services.Project.DeleteImageObject(
		userIdentity,
		input,
	)

	c.JSON(http.StatusOK, data)
}

// @Summary CreateApartment
// @Tags API для взаимодействия с компаниями (управление проектами)
// @Description Создание новой квартиры в объекте
// @ID company-project-object-apartment-create
// @Accept  json
// @Produce  json
// @Param Authorization header string true "Токен доступа для текущего пользователя" example(Bearer access_token
// @Param input body objectModel.ObjectCreateModel true "credentials"
// @Success 201 {object} objectModel.ObjectCreateModel "data"
// @Failure 400,404 {object} httpModel.ResponseMessage
// @Failure 500 {object} httpModel.ResponseMessage
// @Failure default {object} httpModel.ResponseMessage
// @Router /company/project/object/apartment/create [post]
func (h *CompanyHandler) createApartment(c *gin.Context) {
	// Временная заглушка
	_ = httpModel.ResponseMessage{Message: "заглушка"}

	var input apartmentModel.ApartmentCreateModel
	if err := c.BindJSON(&input); err != nil {
		utilContext.NewErrorResponse(c, http.StatusInternalServerError, err.Error())
		return
	}

	userIdentity, err := utilContext.GetContextUserInfo(c)
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusForbidden, err.Error())
		return
	}

	data, err := h.services.Project.CreateApartment(
		userIdentity,
		input,
	)

	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	c.JSON(http.StatusCreated, data)
}

// @Summary UpdateApartment
// @Tags API для взаимодействия с компаниями (управление проектами)
// @Description Создание новой квартиры в объекте
// @ID company-project-object-apartment-update
// @Accept  json
// @Produce  json
// @Param Authorization header string true "Токен доступа для текущего пользователя" example(Bearer access_token
// @Param input body objectModel.ObjectCreateModel true "credentials"
// @Success 201 {object} objectModel.ObjectCreateModel "data"
// @Failure 400,404 {object} httpModel.ResponseMessage
// @Failure 500 {object} httpModel.ResponseMessage
// @Failure default {object} httpModel.ResponseMessage
// @Router /company/project/object/apartment/update [post]
func (h *CompanyHandler) updateApartment(c *gin.Context) {
	var input apartmentModel.ApartmentUpdateModel
	if err := c.BindJSON(&input); err != nil {
		utilContext.NewErrorResponse(c, http.StatusInternalServerError, err.Error())
		return
	}

	userIdentity, err := utilContext.GetContextUserInfo(c)
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusForbidden, err.Error())
		return
	}

	data, err := h.services.Project.UpdateApartment(
		userIdentity,
		input,
	)

	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	c.JSON(http.StatusCreated, data)
}

// @Summary DeleteApartment
// @Tags API для взаимодействия с компаниями (управление проектами)
// @Description Создание новой квартиры в объекте
// @ID company-project-object-apartment-delete
// @Accept  json
// @Produce  json
// @Param Authorization header string true "Токен доступа для текущего пользователя" example(Bearer access_token
// @Param input body objectModel.ObjectCreateModel true "credentials"
// @Success 201 {object} objectModel.ObjectCreateModel "data"
// @Failure 400,404 {object} httpModel.ResponseMessage
// @Failure 500 {object} httpModel.ResponseMessage
// @Failure default {object} httpModel.ResponseMessage
// @Router /company/project/object/apartment/delete [post]
func (h *CompanyHandler) deleteApartment(c *gin.Context) {
	var input apartmentModel.ApartmentDeleteModel
	if err := c.BindJSON(&input); err != nil {
		utilContext.NewErrorResponse(c, http.StatusInternalServerError, err.Error())
		return
	}

	userIdentity, err := utilContext.GetContextUserInfo(c)
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusForbidden, err.Error())
		return
	}

	data, err := h.services.Project.DeleteApartment(
		userIdentity,
		input,
	)

	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	c.JSON(http.StatusCreated, data)
}

// @Summary AddImageApartment
// @Tags API для взаимодействия с компаниями (управление проектами)
// @Description Добавление изображения объекту
// @ID company-project-object-apartment-add-image
// @Accept  json
// @Produce  json
// @Param Authorization header string true "Токен доступа для текущего пользователя" example(Bearer access_token)
// @Param image query string true "image"
// @Param uuid query string true "uuid"
// @Success 200 {object} projectModel.ProjectImgModel "data"
// @Failure 400,404 {object} httpModel.ResponseMessage
// @Failure 500 {object} httpModel.ResponseMessage
// @Failure default {object} httpModel.ResponseMessage
// @Router /company/project/object/apartment/add/image [post]
func (h *CompanyHandler) addImageApartment(c *gin.Context) {
	form, err := c.MultipartForm()
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusInternalServerError, err.Error())
		return
	}

	file := form.File["image"]
	fileImg := file[len(file)-1]
	objectUuid := c.PostForm("uuid")

	sFilename := strings.Split(fileImg.Filename, ".")

	newFilename := uuid.NewV4().String()
	filepath := pathConstant.PUBLIC_APARTMENT + newFilename

	userIdentity, err := utilContext.GetContextUserInfo(c)
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusForbidden, err.Error())
		return
	}

	data, err := h.services.Project.AddImageApartment(
		userIdentity,
		apartmentModel.ApartmentImgModel{
			Uuid:     objectUuid,
			Filename: newFilename,
			Filepath: filepath,
			Ext:      sFilename[len(sFilename)-1],
		},
	)

	if err != nil {
		form.RemoveAll()
		utilContext.NewErrorResponse(c, http.StatusForbidden, err.Error())
		return
	}

	c.SaveUploadedFile(fileImg, filepath)
	c.JSON(http.StatusOK, data)
}

// @Summary DeleteImageApartment
// @Tags API для взаимодействия с компаниями (управление проектами)
// @Description Добавление изображения объекту
// @ID company-project-object-apartment-delete-image
// @Accept  json
// @Produce  json
// @Param Authorization header string true "Токен доступа для текущего пользователя" example(Bearer access_token
// @Param image query string true "image"
// @Param uuid query string true "uuid"
// @Success 200 {object} projectModel.ProjectImgModel "data"
// @Failure 400,404 {object} httpModel.ResponseMessage
// @Failure 500 {object} httpModel.ResponseMessage
// @Failure default {object} httpModel.ResponseMessage
// @Router /company/project/object/apartment/delete/image [post]
func (h *CompanyHandler) deleteImageApartment(c *gin.Context) {
	var input apartmentModel.ApartmentImgUuidModel
	if err := c.BindJSON(&input); err != nil {
		utilContext.NewErrorResponse(c, http.StatusInternalServerError, err.Error())
		return
	}

	userIdentity, err := utilContext.GetContextUserInfo(c)
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusForbidden, err.Error())
		return
	}

	data, err := h.services.Project.DeleteImageApartment(
		userIdentity,
		input,
	)

	c.JSON(http.StatusOK, data)
}
