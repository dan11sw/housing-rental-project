package user

import (
	utilContext "main-server/pkg/handler/util"
	apartmentModel "main-server/pkg/model/apartment"
	companyModel "main-server/pkg/model/company"
	httpModel "main-server/pkg/model/http"
	objectModel "main-server/pkg/model/object"
	projectModel "main-server/pkg/model/project"
	rbacModel "main-server/pkg/model/rbac"
	userModel "main-server/pkg/model/user"
	"net/http"

	"github.com/gin-gonic/gin"
)

// @Summary GetUserCompany
// @Tags API для пользователя
// @Description Получение информации о компании, к которой принадлежит пользователь
// @ID user-company-get
// @Accept  json
// @Produce  json
// @Param Authorization header string true "Токен доступа для текущего пользователя" example(Bearer access_token
// @Success 200 {object} company.CompanyInfoModelEx "data"
// @Failure 400,404 {object} httpModel.ResponseMessage
// @Failure 500 {object} httpModel.ResponseMessage
// @Failure default {object} httpModel.ResponseMessage
// @Router /user/company/get [post]
func (h *UserHandler) getUserCompany(c *gin.Context) {
	userIdentity, err := utilContext.GetContextUserInfo(c)
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusForbidden, err.Error())
		return
	}

	data, err := h.services.User.GetUserCompany(userIdentity)
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusInternalServerError, err.Error())
		return
	}

	if len(data.Uuid) <= 0 {
		c.JSON(http.StatusOK, nil)
	} else {
		c.JSON(http.StatusOK, data)
	}
}

// @Summary GetUserRoles
// @Tags API для пользователя
// @Description Получение информации о всех ролях пользователя
// @ID user-role-get-all
// @Accept  json
// @Produce  json
// @Param Authorization header string true "Токен доступа для текущего пользователя" example(Bearer access_token
// @Success 200 {object} userModel.UserRoleModel "data"
// @Failure 400,404 {object} httpModel.ResponseMessage
// @Failure 500 {object} httpModel.ResponseMessage
// @Failure default {object} httpModel.ResponseMessage
// @Router /user/role/get/all [post]
func (h *UserHandler) getUserRoles(c *gin.Context) {
	// PLUG: заглушка
	_ = userModel.UserRoleModel{}

	userIdentity, err := utilContext.GetContextUserInfo(c)
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusForbidden, err.Error())
		return
	}

	data, err := h.services.User.GetAllRoles(*userIdentity)

	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusInternalServerError, err.Error())
		return
	}

	c.JSON(http.StatusOK, data)
}

// @Summary CheckAccess
// @Tags API для пользователя
// @Description Проверка пользовательских прав на подключение к тому или иному административному модулю
// @ID user-check-access
// @Accept  json
// @Produce  json
// @Param Authorization header string true "Токен доступа для текущего пользователя" example(Bearer access_token
// @Success 200 {object} httpModel.ResponseValue "data"
// @Failure 400,404 {object} httpModel.ResponseMessage
// @Failure 500 {object} httpModel.ResponseMessage
// @Failure default {object} httpModel.ResponseMessage
// @Router /user/access/check [post]
func (h *UserHandler) accessCheck(c *gin.Context) {
	userIdentity, err := utilContext.GetContextUserInfo(c)
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusForbidden, err.Error())
		return
	}

	var input rbacModel.RoleValueModel
	if err := c.Bind(&input); err != nil {
		utilContext.NewErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	data, err := h.services.User.AccessCheck(userIdentity.UserId, userIdentity.DomainId, input)
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusInternalServerError, err.Error())
		return
	}

	c.JSON(http.StatusOK, httpModel.ResponseValue{
		Value: data,
	})
}

// @Summary GetProjects
// @Tags API для взаимодействия с компаниями (управление проектами)
// @Description Получение среза из общего числа проектов компании
// @ID user-project-get-all
// @Accept  json
// @Produce  json
// @Param Authorization header string true "Токен доступа для текущего пользователя" example(Bearer access_token
// @Param input body projectModel.ProjectCountModel true "credentials"
// @Success 200 {object} projectModel.ProjectAnyCountModel "data"
// @Failure 400,404 {object} httpModel.ResponseMessage
// @Failure 500 {object} httpModel.ResponseMessage
// @Failure default {object} httpModel.ResponseMessage
// @Router /user/project/get/all [post]
func (h *UserHandler) getProjects(c *gin.Context) {
	var input projectModel.ProjectCountModel
	if err := c.BindJSON(&input); err != nil {
		utilContext.NewErrorResponse(c, http.StatusInternalServerError, err.Error())
		return
	}

	data, err := h.services.User.GetProjects(input)
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	c.JSON(http.StatusOK, data)
}

// @Summary GetProject
// @Tags API для взаимодействия с компаниями (управление проектами)
// @Description Получение информации о конкретном проекте
// @ID user-project-get
// @Accept  json
// @Produce  json
// @Param Authorization header string true "Токен доступа для текущего пользователя" example(Bearer access_token
// @Param input body projectModel.ProjectUuidModel true "credentials"
// @Success 200 {object} projectModel.ProjectLowInfoModel "data"
// @Failure 400,404 {object} httpModel.ResponseMessage
// @Failure 500 {object} httpModel.ResponseMessage
// @Failure default {object} httpModel.ResponseMessage
// @Router /user/project/get [post]
func (h *UserHandler) getProject(c *gin.Context) {
	var input projectModel.ProjectUuidModel
	if err := c.BindJSON(&input); err != nil {
		utilContext.NewErrorResponse(c, http.StatusInternalServerError, err.Error())
		return
	}

	data, err := h.services.User.GetProject(input)
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	c.JSON(http.StatusOK, data)
}

// @Summary GetObject
// @Tags API для взаимодействия с компаниями (управление проектами)
// @Description Получение информации о конкретном проекте
// @ID user-project-get
// @Accept  json
// @Produce  json
// @Param Authorization header string true "Токен доступа для текущего пользователя" example(Bearer access_token
// @Param input body projectModel.ProjectUuidModel true "credentials"
// @Success 200 {object} projectModel.ProjectLowInfoModel "data"
// @Failure 400,404 {object} httpModel.ResponseMessage
// @Failure 500 {object} httpModel.ResponseMessage
// @Failure default {object} httpModel.ResponseMessage
// @Router /user/object/get [post]
func (h *UserHandler) getObject(c *gin.Context) {
	var input objectModel.ObjectUuidModel
	if err := c.BindJSON(&input); err != nil {
		utilContext.NewErrorResponse(c, http.StatusInternalServerError, err.Error())
		return
	}

	data, err := h.services.User.GetObject(input)
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	c.JSON(http.StatusOK, data)
}

// @Summary GetApartment
// @Tags API для взаимодействия с компаниями (управление проектами)
// @Description Получение информации о конкретной квартире
// @ID user-apartment-get
// @Accept  json
// @Produce  json
// @Param Authorization header string true "Токен доступа для текущего пользователя" example(Bearer access_token
// @Param input body projectModel.ProjectUuidModel true "credentials"
// @Success 200 {object} projectModel.ProjectLowInfoModel "data"
// @Failure 400,404 {object} httpModel.ResponseMessage
// @Failure 500 {object} httpModel.ResponseMessage
// @Failure default {object} httpModel.ResponseMessage
// @Router /user/apartment/get [post]
func (h *UserHandler) getApartment(c *gin.Context) {
	var input apartmentModel.ApartmentUuidModel
	if err := c.BindJSON(&input); err != nil {
		utilContext.NewErrorResponse(c, http.StatusInternalServerError, err.Error())
		return
	}

	data, err := h.services.User.GetApartment(input)
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	c.JSON(http.StatusOK, data)
}

// @Summary GetCompanies
// @Tags API для взаимодействия с компаниями (управление проектами)
// @Description Получение информации о конкретной квартире
// @ID user-apartment-get
// @Accept  json
// @Produce  json
// @Param Authorization header string true "Токен доступа для текущего пользователя" example(Bearer access_token
// @Param input body projectModel.ProjectUuidModel true "credentials"
// @Success 200 {object} projectModel.ProjectLowInfoModel "data"
// @Failure 400,404 {object} httpModel.ResponseMessage
// @Failure 500 {object} httpModel.ResponseMessage
// @Failure default {object} httpModel.ResponseMessage
// @Router /user/builder/get/all [get]
func (h *UserHandler) getBuilders(c *gin.Context) {
	var input companyModel.CompanyCountModel
	if err := c.BindJSON(&input); err != nil {
		utilContext.NewErrorResponse(c, http.StatusInternalServerError, err.Error())
		return
	}

	data, err := h.services.User.GetBuilders(input)
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	c.JSON(http.StatusOK, data)
}

// @Summary GetShortCompanies
// @Tags API для взаимодействия с компаниями (управление проектами)
// @Description Получение информации о конкретной квартире
// @ID user-apartment-get
// @Accept  json
// @Produce  json
// @Param Authorization header string true "Токен доступа для текущего пользователя" example(Bearer access_token
// @Param input body projectModel.ProjectUuidModel true "credentials"
// @Success 200 {object} projectModel.ProjectLowInfoModel "data"
// @Failure 400,404 {object} httpModel.ResponseMessage
// @Failure 500 {object} httpModel.ResponseMessage
// @Failure default {object} httpModel.ResponseMessage
// @Router /user/builder/short/get/all [get]
func (h *UserHandler) getShortBuilders(c *gin.Context) {
	data, err := h.services.User.GetShortBuilders()
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	c.JSON(http.StatusOK, data)
}

// @Summary GetBuilder
// @Tags API для взаимодействия с компаниями (управление проектами)
// @Description Получение информации о конкретной квартире
// @ID user-apartment-get
// @Accept  json
// @Produce  json
// @Param Authorization header string true "Токен доступа для текущего пользователя" example(Bearer access_token
// @Param input body projectModel.ProjectUuidModel true "credentials"
// @Success 200 {object} projectModel.ProjectLowInfoModel "data"
// @Failure 400,404 {object} httpModel.ResponseMessage
// @Failure 500 {object} httpModel.ResponseMessage
// @Failure default {object} httpModel.ResponseMessage
// @Router /user/builder/get [get]
func (h *UserHandler) getBuilder(c *gin.Context) {
	var input companyModel.CompanyUuidModel
	if err := c.BindJSON(&input); err != nil {
		utilContext.NewErrorResponse(c, http.StatusInternalServerError, err.Error())
		return
	}

	data, err := h.services.User.GetBuilder(input)
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	c.JSON(http.StatusOK, data)
}

// @Summary GetSubjectFilter
// @Tags API для взаимодействия с компаниями (управление проектами)
// @Description Получение информации о конкретной квартире
// @ID user-apartment-get
// @Accept  json
// @Produce  json
// @Param Authorization header string true "Токен доступа для текущего пользователя" example(Bearer access_token
// @Param input body projectModel.ProjectUuidModel true "credentials"
// @Success 200 {object} projectModel.ProjectLowInfoModel "data"
// @Failure 400,404 {object} httpModel.ResponseMessage
// @Failure 500 {object} httpModel.ResponseMessage
// @Failure default {object} httpModel.ResponseMessage
// @Router /user/subject/filter/get/all [get]
func (h *UserHandler) getSubjectFilter(c *gin.Context) {
	var input userModel.MapFilterModel
	if err := c.BindJSON(&input); err != nil {
		utilContext.NewErrorResponse(c, http.StatusInternalServerError, err.Error())
		return
	}

	data, err := h.services.User.GetSubjectFilter(input)
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	c.JSON(http.StatusOK, data)
}
