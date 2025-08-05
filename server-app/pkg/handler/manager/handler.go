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

type ManagerHandler struct {
	rootHandler *gin.Engine
	services    *service.Service
}

func NewManagerHandler(root *gin.Engine, services *service.Service) *ManagerHandler {
	return &ManagerHandler{
		rootHandler: root,
		services:    services,
	}
}

/* Инициализация маршрутов для авторизации пользователя */
func (h *ManagerHandler) InitRoutes(
	middleware *map[string]func(c *gin.Context),
	hasRole func(role string) func(c *gin.Context),
) {
	// URL: /manager
	admin := h.rootHandler.Group(route.MANAGER, (*middleware)[middlewareConstant.MN_UI], hasRole(roleConstant.ROLE_ADMIN))
	{
		// URL: /manager/user
		user := admin.Group(route.USER)
		{
			// URL: /manager/user/get/all
			user.POST(route.GET_ALL, h.getAllUsers)
		}

		// URL: /manager/company
		company := admin.Group(route.ADMIN_COMPANY)
		{
			// URL: /manager/company/create
			company.POST(route.CREATE, h.createCompany)
		}
	}
}
