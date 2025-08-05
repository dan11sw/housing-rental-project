/* Библиотеки */
import { lazy } from "react";

/* Модели */
import IRouteModel from "src/models/IRouteModel";

/* Константы */
import ManagerRoute from "src/constants/addresses/routes/manager.route";


/* Контейнеры */
const BuilderEditPage = lazy(() => import("src/containers/Manager/BuilderEditPage"));
const BuilderStatisticsPage = lazy(() => import("src/containers/Manager/BuilderStatisticsPage"));
const ManagerPage = lazy(() => import("src/containers/Manager/ManagerPage"));

/**
 * Константы конфигурирования внутренней маршрутизации сайта
 */
const managerRouteConfig: IRouteModel[] = [
    {
        // URL: /manager/builder/edit
        path: ManagerRoute.builderEdit,
        element: BuilderEditPage
    },

    {
        // URL: /manager/builder/statistics
        path: ManagerRoute.builderStatistics,
        element: BuilderStatisticsPage
    },

    {
        // URL: /manager/builder
        path: '',
        element: ManagerPage
    }
];

export default managerRouteConfig;