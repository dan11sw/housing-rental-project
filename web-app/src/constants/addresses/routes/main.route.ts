import {PageProfileRouteConfig} from "src/constants/addresses/routes/profile.route";
import {PagePwdRecoveryRouteConfig} from "src/constants/addresses/routes/pwd-recovery.route";
import {PageApartmentRouteConfig} from "src/constants/addresses/routes/apartment.route";
import {RoutesBuilder} from "src/utils/route-utils/RoutesBuilder";
import RouteDescription = RoutesBuilder.RouteDescription;

const rootRoutes = {
    path: '/',
    paths: {
        profile: PageProfileRouteConfig.profileRoutes,
        pwdRecovery: PagePwdRecoveryRouteConfig.pwdRecoveryRoutes,
        apartment: PageApartmentRouteConfig.apartmentRoutes,
    }
} satisfies RouteDescription
export const RootRoutes = RoutesBuilder.buildRoutes(rootRoutes)

export const MainRouteDefault = "";

/* Главные маршруты в веб-приложении */
const MainRoute = {
    // Адрес домашней страницы
    home_page: '/home',
    plug_page: '/plug',
    builder_list: '/builder/list',
    company_page: '/company',
    project_search: '/project-search',
    builder_search: '/builder-search',
    builder_info: "/builder/info",
    
    messenger: '/messenger',
    profile: RootRoutes.profile.fullPath(),
    pwd_recovery: RootRoutes.pwdRecovery.fullPath(),
    apartment: RootRoutes.apartment.fullPath(),

    // Адрес по-умолчанию
    default: MainRouteDefault
};

export default MainRoute;


