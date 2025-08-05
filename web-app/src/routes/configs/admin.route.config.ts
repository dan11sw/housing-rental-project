import { lazy } from "react";

/* Модели */
import IRouteModel from "src/models/IRouteModel";

/* Константы */
import { AdminRouteDefault } from "src/constants/addresses/routes/admin.route";

const AdminPage = lazy(() => import("src/containers/Admin/AdminPage"));

/**
 * Константы конфигурирования внутренней маршрутизации сайта
 */
const adminRouteConfig: IRouteModel[] = [
    {
        // URL: /admin
        path: AdminRouteDefault,
        element: AdminPage
    }
];

export default adminRouteConfig;