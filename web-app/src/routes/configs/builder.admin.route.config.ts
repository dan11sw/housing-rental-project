/* Библиотеки */
import { lazy } from "react";

/* Модели */
import IRouteModel from "src/models/IRouteModel";

/* Константы */
import BuilderAdminRoute, { BuilderAdminRouteDefault } from "src/constants/addresses/routes/builder.admin.route";

/* Контейнеры */
const BuilderAdminPage = lazy(() => import("src/containers/BuilderAdmin/BuilderAdminPage"));
const CreateObjectPage = lazy(() => import("src/containers/BuilderAdmin/Object/CreateObjectPage"));
const CreateProjectPage = lazy(() => import("src/containers/BuilderAdmin/Project/CreateProjectPage"));
const ManagerListPage = lazy(() => import("src/containers/BuilderAdmin/Manager/ManagerListPage"));
const ProjectEditPage = lazy(() => import("src/containers/BuilderAdmin/Project/ProjectEditPage"));
const ProjectListPage = lazy(() => import("src/containers/BuilderAdmin/Project/ProjectListPage"));
const CompanyEditPage = lazy(() => import("src/containers/BuilderAdmin/CompanyEditPage"));
const ManagerInfoPage = lazy(() => import("src/containers/BuilderAdmin/Manager/ManagerInfoPage"));
const EditObjectPage = lazy(() => import("src/containers/BuilderAdmin/Object/EditObjectPage"));
const EEditObjectPage = lazy(() => import("src/containers/BuilderAdmin/Object/EEditObjectPage"));
const ECreateObjectPage = lazy(() => import("src/containers/BuilderAdmin/Object/ECreateObjectPage"));

/**
 * Константы конфигурирования внутренней маршрутизации сайта
 */
const builderAdminRouteConfig: IRouteModel[] = [
    {
        // URL: /builder/admin
        path: BuilderAdminRouteDefault,
        element: BuilderAdminPage
    },

    {
        // URL: /builder/admin/company
        path: BuilderAdminRoute.company,
        element: CompanyEditPage
    },

    {
        // URL: /builder/admin/manager/list
        path: BuilderAdminRoute.manager_list,
        element: ManagerListPage
    },

    {
        // URL: /builder/admin/project/list
        path: BuilderAdminRoute.project_list,
        element: ProjectListPage
    },

    {
        // URL: /builder/admin/project/create
        path: BuilderAdminRoute.project_create,
        element: CreateProjectPage
    },

    {
        // URL: /builder/admin/project/edit/:uuid
        path: `${BuilderAdminRoute.project_edit}/:uuid`,
        element: ProjectEditPage
    },

    {
        // URL: /builder/admin/object/add/:uuid
        path: `${BuilderAdminRoute.object_add}/:uuid`,
        element: ECreateObjectPage
    },

    {
        // URL: /builder/admin/project/create/add/object
        path: BuilderAdminRoute.project_add_object,
        element: CreateObjectPage
    },

    {
        // URL: /builder/admin/project/edit/object
        path: BuilderAdminRoute.project_edit_object,
        element: EditObjectPage
    },

    {
        // URL: /builder/admin/object/edit/:uuid
        path: `${BuilderAdminRoute.object_edit}/:uuid`,
        element: EEditObjectPage
    },

    {
        // URL: /builder/admin/manager/info
        path: BuilderAdminRoute.manager_info,
        element: ManagerInfoPage
    },

    /*{
        // URL: /builder/admin/main
        path: BuilderAdminRoute.main,
        element: BuilderAdminPage
    },*/
];

export default builderAdminRouteConfig;