package company

import (
	"fmt"
	_ "main-server/docs"
	middlewareConstant "main-server/pkg/constant/middleware"
	roleConstant "main-server/pkg/constant/role"
	"main-server/pkg/constant/route"
	service "main-server/pkg/service"

	"github.com/gin-gonic/gin"
	_ "github.com/swaggo/files"
	_ "github.com/swaggo/gin-swagger"
)

type CompanyHandler struct {
	rootHandler *gin.Engine
	services    *service.Service
}

func NewCompanyHandler(root *gin.Engine, services *service.Service) *CompanyHandler {
	return &CompanyHandler{
		rootHandler: root,
		services:    services,
	}
}

/* Инициализация маршрутов для авторизации пользователя */
func (h *CompanyHandler) InitRoutes(
	middleware *map[string]func(c *gin.Context),
	hasRole func(role string) func(c *gin.Context),
	hasRoles func(exp string, roles ...string) func(c *gin.Context),
	hasRoleWithSubject func(subjectId string, role string) func(c *gin.Context),
) {
	// URL: /company
	company := h.rootHandler.Group(
		route.COMPANY,
		(*middleware)[middlewareConstant.MN_UI],
	)
	{
		// URL: /company/get/all
		company.GET(route.GET_ALL, h.companyGetAll)

		// URL: /project
		project := company.Group(route.PROJECT)
		{
			// URL: /company/project/create
			project.POST(route.CREATE, h.createProject)

			// URL: /company/project/delete
			project.POST(route.DELETE, h.deleteProject)

			// URL: /company/project/update
			project.POST(
				route.UPDATE,
				h.projectUpdate,
			)

			// URL: /company/project/update/image
			project.POST(
				fmt.Sprintf("%s/%s", route.UPDATE, route.IMAGE),
				h.projectUpdateImage,
			)

			// URL: /company/project/get
			project.POST(route.GET, h.getProject)

			// URL: /company/project/get/all
			project.POST(route.GET_ALL, h.getProjects)

			object := project.Group(route.OBJECT)
			{
				// URL: /company/project/object/create
				object.POST(route.CREATE, h.createObject)

				// URL: /company/project/object/delete
				object.POST(route.DELETE, h.deleteObject)

				// URL: /company/project/object/add/image
				object.POST(route.ADD+route.IMAGE, h.addImageObject)

				// URL: /company/project/object/delete/image
				object.POST(route.DELETE+route.IMAGE, h.deleteImageObject)

				// URL: /company/project/object/update
				object.POST(route.UPDATE, h.editObject)

				apartment := object.Group(route.APARTMENT)
				{
					// URL: /company/project/object/apartment/create
					apartment.POST(route.CREATE, h.createApartment)

					// URL: /company/project/object/apartment/update
					apartment.POST(route.UPDATE, h.updateApartment)

					// URL: /company/project/object/apartment/delete
					apartment.POST(route.DELETE, h.deleteApartment)

					// URL: /company/project/object/apartment/add/image
					apartment.POST(route.ADD+route.IMAGE, h.addImageApartment)

					// URL: /company/project/object/apartment/delete/image
					apartment.POST(route.DELETE+route.IMAGE, h.deleteImageApartment)
				}
			}
		}

		// URL: /manager
		manager := company.Group(route.MANAGER)
		{
			// URL: /company/manager/get/all
			manager.POST(route.GET_ALL, hasRoles("OR", roleConstant.ROLE_BUILDER_ADMIN, roleConstant.ROLE_ADMIN), h.getManagers)

			// URL: /company/manager/get
			manager.POST(route.GET, h.companyGetManager)
		}

		// URL: /company/update/image
		company.POST(fmt.Sprintf("%s/%s", route.UPDATE, route.IMAGE),
			hasRoles(
				"OR",
				roleConstant.ROLE_BUILDER_ADMIN,
				roleConstant.ROLE_ADMIN,
				roleConstant.ROLE_MANAGER,
				roleConstant.ROLE_SUPER_ADMIN,
			),
			h.companyUpdateImage,
		)

		// URL: /company/update
		company.POST(route.UPDATE,
			hasRoles(
				"OR",
				roleConstant.ROLE_BUILDER_ADMIN,
				roleConstant.ROLE_ADMIN,
				roleConstant.ROLE_MANAGER,
				roleConstant.ROLE_SUPER_ADMIN,
			),
			h.companyUpdate,
		)
	}
}
