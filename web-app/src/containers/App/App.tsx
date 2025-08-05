/* Libraries */
import React, { useEffect, useState } from "react";
import useRoutes from "src/routes/routes";
import { BrowserRouter } from "react-router-dom";
import { registerLocale } from "react-datepicker";
import { ToastContainer } from "react-toastify";
import ru from "date-fns/locale/ru";

/* Context */
import { authUpdate } from "src/store/actions/AuthAction";
import userAction from "src/store/actions/UserAction";

/* Components */
import NavbarMain from "src/components/Navbar/NavbarMain";
import Footer from "src/components/Footer";

/* Hooks */
import { useAppDispatch, useAppSelector } from "src/hooks/redux.hook";

/* Styles */
import "react-datepicker/dist/react-datepicker.css";
import "react-toastify/dist/ReactToastify.css";
import "mapbox-gl/dist/mapbox-gl.css";
import styled from "styled-components";
import { CommonStyled } from "src/styles/styled-common";
import page = CommonStyled.page;
import styles from "./App.module.scss";

// Регистрация русской локализации для компонента react-datepicker
registerLocale("ru", ru);

/**
 * Функциональный компонент точки входа в веб-приложение
 * @returns {JSX.Element} React-элемент
 */
const App = () => {
  // Селектор авторизационных данных пользователя
  const authSelector = useAppSelector((state) => state.authReducer);
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(authUpdate());
  }, []);

  useEffect(() => {
    if (authSelector.access_token) {
      // @ts-ignore
      dispatch(userAction.getUserCompany(authSelector.access_token));
    }
  }, [authSelector.access_token]);

  // Подключение маршрутизации
  // @ts-ignore
  const routes = useRoutes(authSelector.isAuthenticated);

  return (
    <>
      <BrowserRouter>
        <Page>
          <NavbarMain />
          {routes}
          <Footer />
          <ToastContainer
            position="bottom-left"
            autoClose={2000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
          />
        </Page>
      </BrowserRouter>
    </>
  );
};

export default App;

const Page = styled.div`
  ${page};
`;
