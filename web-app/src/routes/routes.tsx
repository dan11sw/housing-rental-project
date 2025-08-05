/* Библиотеки */
import { Routes, Route, Navigate } from "react-router-dom";
import { useCallback, lazy } from "react";

/* HOC */
import WithToastify from "src/hoc-helpers/WithToastify";

/* Модели */
import IRouteModel from "src/models/IRouteModel";

/* Конфиги */
import builderAdminRouteConfig from "./configs/builder.admin.route.config";
import builderManagerRouteConfig from "./configs/builder.manager.route.config";
import baseRouteConfig from "./configs/base.route.config";
import adminRouteConfig from "./configs/admin.route.config";
import managerRouteConfig from "./configs/manager.route.config";
import userRouteConfig from "./configs/user.route.config";

/* Константы */
import MainRoute from "src/constants/addresses/routes/main.route";
import { ManagerRouteDefault } from "src/constants/addresses/routes/manager.route";
import { BuilderAdminRouteDefault } from "src/constants/addresses/routes/builder.admin.route";
import { AdminRouteDefault } from "src/constants/addresses/routes/admin.route";
import { BuilderManagerRoutes } from "src/constants/addresses/routes/builder.manager.routes";
import { CircularProgress } from "@mui/material";
import React from "react";

const AdminPage = lazy(() => import("src/containers/Admin/AdminPage"));

/**
 * Хук для получения всех маршрутов
 * @param isAuthenticated Флаг авторизации пользователя
 * @returns {JSX.Element} Функциональный компонент по URL
 */
const useRoutes = (isAuthenticated: boolean) => {
  const createRoutes = useCallback((routes: IRouteModel[]) => {
    return (
      routes &&
      routes.map((value) => (
        <Route
          key={value.path}
          path={value.path}
          element={
            <React.Suspense fallback={<CircularProgress />}>
              <value.element />
            </React.Suspense>
          }
        />
      ))
    );
  }, []);

  return (
    <Routes>
      {/* Маршруты администратора */}
      {/* <Route path={AdminRouteDefault}> 
                { createRoutes(adminRouteConfig) }
            </Route> */}

      <Route path={AdminRouteDefault}>
        {createRoutes(adminRouteConfig)}
      </Route>

      {/* Маршруты менеджера */}
      <Route path={ManagerRouteDefault}>
        {createRoutes(managerRouteConfig)}
      </Route>

      {/* Маршруты админа-застройщика */}
      <Route path={BuilderAdminRouteDefault}>
        {createRoutes(builderAdminRouteConfig)}
      </Route>

      {/* Маршруты менеджера-застройщика */}
      <Route path={BuilderManagerRoutes.common}>
        {createRoutes(builderManagerRouteConfig)}
      </Route>

      {/* Базовые маршруты (доступные всем) */}
      {createRoutes(baseRouteConfig)}

      <Route path="*" element={<Navigate to={MainRoute.home_page} />} />
    </Routes>
  );
};

export default WithToastify(useRoutes);
