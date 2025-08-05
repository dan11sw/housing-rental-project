/* Библиотеки */
import { lazy } from "react";

/* Модели */
import IRouteModel from "src/models/IRouteModel";

/* Константы */
import UserRoute from 'src/constants/addresses/routes/user.route';

const ProjectViewPage = lazy(() => import('src/containers/Client/Project/ProjectViewPage'));

/**
 * Константы конфигурирования внутренней маршрутизации сайта
 */
const userRouteConfig: IRouteModel[] = [
    {
        // URL: /user/project/info
        path: UserRoute.ProjectInfo,
        element: ProjectViewPage
    }
];

export default userRouteConfig;




