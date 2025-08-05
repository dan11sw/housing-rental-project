package admin

import (
	_ "main-server/docs"

	middlewareConstant "main-server/pkg/constant/middleware"
	roleConstant "main-server/pkg/constant/role"
	"main-server/pkg/constant/route"
	service "main-server/pkg/service"

	"github.com/gin-gonic/gin"
	_ "github.com/swaggo/files"
	_ "github.com/swaggo/gin-swagger"
)

type AdminHandler struct {
	rootHandler *gin.Engine
	services    *service.Service
}

func NewAdminHandler(root *gin.Engine, services *service.Service) *AdminHandler {
	return &AdminHandler{
		rootHandler: root,
		services:    services,
	}
}

/* Инициализация маршрутов для авторизации пользователя */
func (h *AdminHandler) InitRoutes(
	middleware *map[string]func(c *gin.Context),
	hasRole func(role string) func(c *gin.Context),
	hasRoles func(exp string, roles ...string) func(c *gin.Context),
) {
	// URL: /admin
	admin := h.rootHandler.Group(
		route.ADMIN,
		(*middleware)[middlewareConstant.MN_UI],
	)
	{
		// URL: /admin/user
		user := admin.Group(route.USER)
		{
			// URL: /admin/user/get/all
			user.POST(route.GET_ALL, h.getAllUsers)
		}

		// URL: /admin/company
		company := admin.Group(route.ADMIN_COMPANY, hasRole(roleConstant.ROLE_ADMIN))
		{
			// URL: /admin/company/create
			company.POST(route.CREATE, h.createCompany)
		}

		// URL: /admin/system
		system := admin.Group(route.SYSTEM, hasRole(roleConstant.ROLE_ADMIN))
		{
			// URL: /admin/system/user/add/access
			system.POST(route.USER+route.ADD+route.ACCESS, h.systemUserAddAccess)
		}
	}
}
