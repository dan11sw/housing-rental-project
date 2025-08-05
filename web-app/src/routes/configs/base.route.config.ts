/* Библиотеки */
import { lazy } from "react";

/* Контейнеры */
import MainRoute, {RootRoutes} from 'src/constants/addresses/routes/main.route';

/* Модели */
import IRouteModel from "src/models/IRouteModel";

/* Константы */
import CompanyRoute from "src/constants/addresses/routes/company.route";
import {RoutesBuilder} from 'src/utils/route-utils/RoutesBuilder';
import RouteDescription = RoutesBuilder.RouteDescription;
import {PageProfileRouteConfig} from '../../constants/addresses/routes/profile.route';
import {PagePwdRecoveryRouteConfig} from '../../constants/addresses/routes/pwd-recovery.route';
import {PageApartmentRouteConfig} from '../../constants/addresses/routes/apartment.route';
import UserRoute from 'src/constants/addresses/routes/user.route';
import ApartmentViewPage from 'src/containers/Client/Apartment/ApartmentViewPage';
import ProfileRouting from "src/containers/Client/ProfileRouting/ProfileRouting";
import PwdRecoveryRouting from "src/containers/Client/PwdRecoveryRouting/PwdRecoveryRouting";
import BuilderListPage from 'src/containers/Base/BuilderListPage/BuilderListPage';
import HomePage from "src/containers/Client/HomePage";

const ProjectViewPage = lazy(() => import('src/containers/Client/Project/ProjectViewPage'));
const ObjectViewPage = lazy(() => import('src/containers/Client/Object/ObjectViewPage'));
const ProjectSearchPage = lazy(() => import('src/containers/Client/Project/ProjectSearchPage'));
const CompanyPage = lazy(() => import("src/containers/Client/CompanyPage"));
const MessengerPage = lazy(() => import('src/containers/MessengerPage'));
const BuilderSearchPage = lazy(() => import("src/containers/Client/Builder/BuilderSearchPage"));
const PlugPage = lazy(() => import("src/containers/Client/PlugPage"));
const BuilderViewPage = lazy(() => import("src/containers/Client/Builder/BuilderViewPage"));


/**
 * Константы конфигурирования внутренней маршрутизации сайта
 */
const baseRouteConfig: IRouteModel[] = [
    {
        // URL: /company
        path: CompanyRoute.company_page,
        element: CompanyPage
    },

    {
        // URL: /project-search
        path: MainRoute.project_search,
        element: ProjectSearchPage
    },

    {
        // URL: /home
        path: MainRoute.home_page,
        element: HomePage
    },

    {
        // URL: /builder/list
        path: MainRoute.builder_list,
        element: BuilderListPage
    },

    {
        // URL: /messenger
        path: MainRoute.messenger,
        element: MessengerPage
    },

    {
        // URL: /profile
        path: RootRoutes.profile.path+'/*',
        element: ProfileRouting
    },

    {
        // URL: /project/info/:uuid
        path: `${UserRoute.ProjectInfo}/:uuid`,
        element: ProjectViewPage
    },
    
    {
        // URL: /object/info/:uuid
        path: `${UserRoute.ObjectInfo}/:uuid`,
        element: ObjectViewPage
    },

    {
        // URL: /apartment/info/:uuid
        path: `${UserRoute.ApartmentInfo}/:uuid`,
        element: ApartmentViewPage
    },

    {
        // URL: /builder-search
        path: `${MainRoute.builder_search}`,
        element: BuilderSearchPage
    },

    {
        // URL: /plug,
        path: `${MainRoute.plug_page}`,
        element: PlugPage
    },

    {
        // URL: /builder/info/:uuid
        path: `${UserRoute.BuilderInfo}/:uuid`,
        element: BuilderViewPage
    }
];

export default baseRouteConfig;




