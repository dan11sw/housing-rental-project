package user

import (
	"encoding/json"
	pathConstant "main-server/pkg/constant/path"
	utilContext "main-server/pkg/handler/util"
	httpModel "main-server/pkg/model/http"
	resourceModel "main-server/pkg/model/resource"
	userModel "main-server/pkg/model/user"
	"net/http"

	"github.com/gin-gonic/gin"
	uuid "github.com/satori/go.uuid"
)

// @Summary GetProfile
// @Tags API для пользователя (профиль)
// @Description Получение информации о профиле
// @ID user-profile-get
// @Accept  json
// @Produce  json
// @Param Authorization header string true "Токен доступа для текущего пользователя" example(Bearer access_token
// @Success 200 {object} userModel.UserProfileDataModel "data"
// @Failure 400,404 {object} httpModel.ResponseMessage
// @Failure 500 {object} httpModel.ResponseMessage
// @Failure default {object} httpModel.ResponseMessage
// @Router /user/profile/get [post]
func (h *UserHandler) getProfile(c *gin.Context) {
	// Заглушка
	_ = httpModel.ResponseMessage{}

	data, err := h.services.User.GetProfile(c)

	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusInternalServerError, err.Error())
		return
	}

	var userProfile userModel.UserProfileDataModel

	err = json.Unmarshal([]byte(data.Data), &userProfile)

	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusInternalServerError, err.Error())
		return
	}

	userProfile.Email = data.Email

	c.JSON(http.StatusOK, userProfile)
}

// @Summary UpdateProfile
// @Tags API для пользователя (профиль)
// @Description Обновление информации о пользователе
// @ID user-profile-update
// @Accept  json
// @Produce  json
// @Param Authorization header string true "Токен доступа для текущего пользователя" example(Bearer access_token
// @Param input body userModel.UserProfileUpdateDataModel true "credentials"
// @Success 200 {object} userModel.UserDataDbModel "data"
// @Failure 400,404 {object} httpModel.ResponseMessage
// @Failure 500 {object} httpModel.ResponseMessage
// @Failure default {object} httpModel.ResponseMessage
// @Router /user/profile/update [post]
func (h *UserHandler) updateProfile(c *gin.Context) {
	var input userModel.UserProfileUpdateDataModel

	if err := c.BindJSON(&input); err != nil {
		utilContext.NewErrorResponse(c, http.StatusBadRequest, "invalid input body")
		return
	}

	data, err := h.services.User.UpdateProfile(c, input)
	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusInternalServerError, err.Error())
		return
	}

	c.JSON(http.StatusOK, data)
}

// @Summary UpdateProfileImage
// @Tags API для пользователя (профиль)
// @Description Обновление информации о пользователе
// @ID user-profile-img-update
// @Accept  json
// @Produce  json
// @Param Authorization header string true "Токен доступа для текущего пользователя" example(Bearer access_token
// @Param img query string true "img"
// @Success 200 {object} resourceModel.ImageModel "data"
// @Failure 400,404 {object} httpModel.ResponseMessage
// @Failure 500 {object} httpModel.ResponseMessage
// @Failure default {object} httpModel.ResponseMessage
// @Router /user/profile/image/update [post]
func (h *UserHandler) updateProfileImage(c *gin.Context) {
	// Получаем данные с формы (включая загруженные файлы)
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

	if len(form.File["img"]) <= 0 {
		utilContext.NewErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	file := form.File["img"][0]
	filename := uuid.NewV4().String()
	filepath := pathConstant.PUBLIC_USER + filename

	data, err := h.services.User.UpdateProfileImage(
		userIdentity,
		&resourceModel.ImageModel{
			Filename: filename,
			Filepath: filepath,
		},
	)

	if err != nil {
		utilContext.NewErrorResponse(c, http.StatusInternalServerError, err.Error())
		return
	}

	// Загрузка файла на сервер
	c.SaveUploadedFile(file, filepath)
	c.JSON(http.StatusOK, data)
}
