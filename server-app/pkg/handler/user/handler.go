package user

import (
	_ "main-server/docs"

	middlewareConstant "main-server/pkg/constant/middleware"
	"main-server/pkg/constant/route"
	service "main-server/pkg/service"

	"github.com/gin-gonic/gin"
	_ "github.com/swaggo/files"
	_ "github.com/swaggo/gin-swagger"
)

type UserHandler struct {
	rootHandler *gin.Engine
	services    *service.Service
}

func NewUserHandler(root *gin.Engine, services *service.Service) *UserHandler {
	return &UserHandler{
		rootHandler: root,
		services:    services,
	}
}

/* Инициализация маршрутов для сервиса пользователей */
func (h *UserHandler) InitRoutes(
	middleware *map[string]func(c *gin.Context),
) {
	// URL: /user
	user := h.rootHandler.Group(route.USER)
	{
		// URL: /user/access/check
		user.POST(route.ACCESS_CHECK, (*middleware)[middlewareConstant.MN_UI], h.accessCheck)

		// URL: /user/role/get/all
		user.POST(route.ROLE+"/"+route.GET_ALL, (*middleware)[middlewareConstant.MN_UI], h.getUserRoles)

		// URL: /user/profile
		profile := user.Group(route.PROFILE, (*middleware)[middlewareConstant.MN_UI])
		{
			// URL: /user/profile/get
			profile.POST(route.GET, h.getProfile)

			// URL: /user/profile/update
			profile.POST(route.UPDATE, h.updateProfile)

			// URL: /user/profile/image/update
			profile.POST(route.IMAGE+"/"+route.UPDATE, h.updateProfileImage)
		}

		// URL: /user/company
		company := user.Group(route.COMPANY, (*middleware)[middlewareConstant.MN_UI])
		{
			// URL: /user/company/get
			company.POST(route.GET, h.getUserCompany)
		}

		// URL: /user/builder
		builder := user.Group(route.BUILDER)
		{
			// URL: /user/builder/get
			builder.POST(route.GET, h.getBuilder)

			// URL: /user/builder/get/all
			builder.POST(route.GET_ALL, h.getBuilders)

			// URL: /user/builder/short/get/all
			builder.POST(route.SHORT+route.GET_ALL, h.getShortBuilders)
		}

		// URL: /user/project
		project := user.Group(route.PROJECT)
		{
			// URL: /user/project/get
			project.POST(route.GET, h.getProject)

			// URL: /user/project/get/all
			project.POST(route.GET_ALL, h.getProjects)
		}

		// URL: /user/object
		object := user.Group(route.OBJECT)
		{
			// URL: /user/object/get
			object.POST(route.GET, h.getObject)
		}

		// URL: /user/apartment
		apartment := user.Group(route.APARTMENT)
		{
			// URL: /user/apartment/get
			apartment.POST(route.GET, h.getApartment)
		}

		// URL: /user/subject
		subject := user.Group(route.SUBJECT)
		{
			// URL: /user/subject/filter
			filter := subject.Group(route.OBJECT)
			{
				// URL: /user/subject/filter/get/all
				filter.POST(route.GET_ALL, h.getSubjectFilter)
			}
		}
	}
}
