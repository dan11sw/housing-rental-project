package company

import (
	pathConstant "main-server/pkg/constant/path"
	utilContext "main-server/pkg/handler/util"
	companyModel "main-server/pkg/model/company"
	httpModel "main-server/pkg/model/http"
	"net/http"

	"github.com/gin-gonic/gin"
	uuid "github.com/satori/go.uuid"
)

// @Summary GetManagers
// @Tags API для взаимодействия с компаниями
// @Description Получение среза из общего числа менеджеров компании
// @ID company-manager-get-all
// @Accept  json
// @Produce  json
// @Param Authorization header string true "Токен доступа для текущего пользователя" example(Bearer access_token
// @Param input body companyModel.ManagerCountModel true "credentials"
// @Success 200 {object} companyModel.ManagerAnyCountModel "data"
// @Failure 400,404 {object} httpModel.ResponseMessage
// @Failure 500 {object} httpModel.ResponseMessage
// @Failure default {object} httpModel.ResponseMessage
// @Router /company/manager/get/all [post]
func (h *CompanyHandler) getManagers(c *gin.Context) {
	// Временная заглушка
	_ = httpModel.ResponseMessage{Message: "заглушка"}

	var input companyModel.ManagerCountModel

	if err := c.BindJSON(&input); err != nil {
		utilContext.NewErrorResponse(c, http.StatusInternalServerError, err.Error())
		return
	}

	userIdentity, err := utilContext.GetContextUserInfo(c)
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusForbidden, err.Error())
		return
	}

	data, err := h.services.Company.GetManagers(userIdentity.UserId, userIdentity.DomainId, input)
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	c.JSON(http.StatusOK, data)
}

// @Summary companyUpdateImage
// @Tags API для взаимодействия с компаниями
// @Description Обновление изображения компании
// @ID company-update-image
// @Accept  json
// @Produce  json
// @Param Authorization header string true "Токен доступа для текущего пользователя" example(Bearer access_token
// @Param uuid query string true "uuid"
// @Param logo query string true "logo"
// @Success 200 {object} companyModel.CompanyImageModel "data"
// @Failure 400,404 {object} httpModel.ResponseMessage
// @Failure 500 {object} httpModel.ResponseMessage
// @Failure default {object} httpModel.ResponseMessage
// @Router /company/update [post]
func (h *CompanyHandler) companyUpdateImage(c *gin.Context) {
	form, err := c.MultipartForm()

	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusInternalServerError, err.Error())
		return
	}

	userIdentity, err := utilContext.GetContextUserInfo(c)
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusForbidden, err.Error())
		return
	}

	file := form.File["logo"]
	uuidCompany := c.PostForm("uuid")

	if (len(file) <= 0) || (uuidCompany == "") {
		utilContext.NewErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	fileImg := file[len(file)-1]

	var data companyModel.CompanyImageModel

	newFilename := uuid.NewV4().String()
	filepath := pathConstant.PUBLIC_COMPANY + newFilename

	data, err = h.services.Company.CompanyUpdateImage(
		*userIdentity,
		companyModel.CompanyImageModel{
			Uuid:     uuidCompany,
			Filepath: filepath,
		},
	)

	if err != nil {
		form.RemoveAll()
		utilContext.NewErrorResponse(c, http.StatusInternalServerError, err.Error())
		return
	}

	c.SaveUploadedFile(fileImg, filepath)
	c.JSON(http.StatusOK, data)
}

// @Summary UpdateCompany
// @Tags API для взаимодействия с компаниями
// @Description Создание новой компании (доступно только администратору)
// @ID company-update
// @Accept  json
// @Produce  json
// @Param Authorization header string true "Токен доступа для текущего пользователя" example(Bearer access_token
// @Success 200 {object} companyModel.CompanyUpdateModel "data"
// @Failure 400,404 {object} httpModel.ResponseMessage
// @Failure 500 {object} httpModel.ResponseMessage
// @Failure default {object} httpModel.ResponseMessage
// @Router /company/update [post]
func (h *CompanyHandler) companyUpdate(c *gin.Context) {
	var input companyModel.CompanyUpdateModel

	if err := c.BindJSON(&input); err != nil {
		utilContext.NewErrorResponse(c, http.StatusInternalServerError, err.Error())
		return
	}

	userIdentity, err := utilContext.GetContextUserInfo(c)
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusForbidden, err.Error())
		return
	}

	data, err := h.services.Company.CompanyUpdate(
		*userIdentity,
		input,
	)

	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusForbidden, err.Error())
		return
	}

	c.JSON(http.StatusOK, data)
}

// @Summary Get manager
// @Tags API для взаимодействия с компаниями
// @Description Получение информации о менеджере
// @ID company-get-manager
// @Accept  json
// @Produce  json
// @Param Authorization header string true "Токен доступа для текущего пользователя" example(Bearer access_token)
// @Param input body companyModel.ManagerUuidModel true "credentials"
// @Success 200 {object} companyModel.ManagerCompanyModel "data"
// @Failure 400,404 {object} httpModel.ResponseMessage
// @Failure 500 {object} httpModel.ResponseMessage
// @Failure default {object} httpModel.ResponseMessage
// @Router /company/manager/get [post]
func (h *CompanyHandler) companyGetManager(c *gin.Context) {
	var input companyModel.ManagerUuidModel

	if err := c.BindJSON(&input); err != nil {
		utilContext.NewErrorResponse(c, http.StatusInternalServerError, err.Error())
		return
	}

	userIdentity, err := utilContext.GetContextUserInfo(c)
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusForbidden, err.Error())
		return
	}

	data, err := h.services.Company.GetManager(
		*userIdentity,
		input,
	)

	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusForbidden, err.Error())
		return
	}

	c.JSON(http.StatusOK, data)
}

// @Summary GetCompanies
// @Tags API для взаимодействия с компаниями
// @Description Получение среза из общего числа компаний системы
// @ID company-get-all
// @Accept  json
// @Produce  json
// @Param Authorization header string true "Токен доступа для текущего пользователя" example(Bearer access_token)
// @Param input body companyModel.CompanyLimitModel true "credentials"
// @Success 200 {object} companyModel.CompanyListModel "data"
// @Failure 400,404 {object} httpModel.ResponseMessage
// @Failure 500 {object} httpModel.ResponseMessage
// @Failure default {object} httpModel.ResponseMessage
// @Router /company/get/all [get]
func (h *CompanyHandler) companyGetAll(c *gin.Context) {
	var input companyModel.CompanyLimitModel

	if err := c.BindJSON(&input); err != nil {
		utilContext.NewErrorResponse(c, http.StatusInternalServerError, err.Error())
		return
	}

	data, err := h.services.Company.GetAll(&input)
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	c.JSON(http.StatusOK, data)
}
