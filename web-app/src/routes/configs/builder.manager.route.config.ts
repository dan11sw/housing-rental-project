/* Библиотеки */
import { lazy } from "react";

/* Модели */
import IRouteModel from "src/models/IRouteModel";

/* Константы */
import { BuilderManagerRoutes } from "src/constants/addresses/routes/builder.manager.routes";

/* Контейнеры */
const ClientListPage = lazy(() => import("src/containers/BuilderManager/ClientListPage"));
const ObjectInfoPage = lazy(() => import("src/containers/BuilderManager/ObjectInfoPage"));
const ProjectInfoPage = lazy(() => import("src/containers/BuilderManager/ProjectInfoPage"));
const BuilderManagerPage = lazy(() => import("src/containers/BuilderManager/ManagerPage/BuilderManagerPage"));

/**
 * Константы конфигурирования внутренней маршрутизации сайта
 */
const builderManagerRouteConfig: IRouteModel[] = [
    {
        // URL: /builder/manager/clients
        path: BuilderManagerRoutes.clients,
        element: ClientListPage
    },

    {
        // URL: /builder/manager/object/info
        path: BuilderManagerRoutes.objectInfo,
        element: ObjectInfoPage
    },

    {
        // URL: /builder/manager/project/info
        path: BuilderManagerRoutes.projectInfo,
        element: ProjectInfoPage
    },

    {
        // URL: /builder/manager
        path: '',
        element: BuilderManagerPage
    }
];

export default builderManagerRouteConfig;