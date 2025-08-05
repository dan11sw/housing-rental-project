/* Libraries */
import axios from "axios";

/* Context */
import { authSlice } from "../reducers/AuthSlice";
import { messageQueueSlice } from "../reducers/MessageQueueSlice";
import messageQueueAction from "./MessageQueueAction";

/* Constants */
import MainApi from "src/constants/addresses/apis/main.api";
import AuthApi from "src/constants/addresses/apis/auth.api";
import { userSlice } from "../reducers/UserSlice";
import userAction from "./UserAction";

/**
 * Авторизация пользователя
 * @param {*} data Авторизационные данные пользователя
 * @returns
 */
export const authSignIn = (data: { email: string, password: string }) => async (dispatch) => {
    try {
        // Изменение состояния loading слайса
        dispatch(authSlice.actions.loadingStart());

        const response = await axios.post(
            (MainApi.main_server + AuthApi.sign_in),
            JSON.stringify({
                ...data
            }),
            {
                withCredentials: true
            }
        );

        // Обработка ошибок
        if ((response.status !== 200) && (response.status !== 201)) {
            dispatch(messageQueueAction.addMessage(response, "error"));
            return;
        }

        dispatch(messageQueueAction.addMessage(response, "success", "Успешная авторизация!"));

        // Вызов операции для авторизации пользователя в рамках системы управления состоянием
        dispatch(authSlice.actions.signInSuccess(response.data));

        // Получение информации о пользователе
        dispatch(userAction.getUserInfo());
    } catch (e) {
        // @ts-ignore
        dispatch(messageQueueAction.errorMessage(e));
    } finally {
        dispatch(authSlice.actions.loadingEnd());
    }
};

/**
 * Регистрация нового пользователя
 * @param {*} data Регистрационные данные пользователя
 * @param {*} profileImage Изображение пользователя (фото профиля)
 * @returns
 */
export const authSignUp = (data, profileImage) => async (dispatch) => {
    try {
        dispatch(authSlice.actions.loadingStart());

        const response = await axios.post(
            (MainApi.main_server + AuthApi.sign_up),
            JSON.stringify({
                ...data
            }),
            {
                headers: {
                    'Content-Type': 'application/json'
                },
                withCredentials: true
            }
        );

        if ((response.status !== 200) && (response.status !== 201)) {
            dispatch(messageQueueAction.addMessage(response, "error"));
            return;
        }

        // Загрузка пользовательского изображения на сервер
        if (profileImage) {
            const formData = new FormData();
            formData.append("file", profileImage);

            await axios.post(
                (MainApi.main_server + AuthApi.upload_profile_image),
                formData,
                {
                    headers: {
                        'Authorization': 'Bearer ' + response.data.access_token
                    }
                }
            );
        }

        dispatch(messageQueueAction.addMessage(response, "success", "Успешная регистрация нового пользователя!"));
        dispatch(authSlice.actions.signUpSuccess(response.data));

         // Получение информации о пользователе
         dispatch(userAction.getUserInfo());
    } catch (e) {
        // @ts-ignore
        dispatch(messageQueueAction.errorMessage(e));
    }

    dispatch(authSlice.actions.loadingEnd());
};

/**
 * Обновление токена доступа
 * @param {*} data Данные для обновления токена
 * @returns
 */
export const refreshAccessToken = (data: { refresh_token: string|null }) => async (dispatch) => {
    dispatch(authSlice.actions.loadingStart());

    try {
        dispatch(authSlice.actions.signInSuccess(data));
    } catch (e) {
        // @ts-ignore
        dispatch(messageQueueAction.errorMessage(e));
    }

    dispatch(authSlice.actions.loadingEnd());
}

/* Function for update data user from local storage */
export const authUpdate = () => async (dispatch) => {
    try {
        dispatch(authSlice.actions.loadingStart());
        dispatch(authSlice.actions.getAuthData());
    } catch (e) {
        // @ts-ignore
        dispatch(messageQueueAction.errorMessage(e));
    }

    dispatch(authSlice.actions.loadingEnd());
};

/**
 * Выход пользователя из системы
 * @param {*} access_token Токен доступа
 * @returns
 */
export const authLogout = (access_token, refresh_token) => async (dispatch) => {
    try {
        dispatch(authSlice.actions.loadingStart());

        await axios.post(
            (MainApi.main_server + AuthApi.logout),
            JSON.stringify({
                refresh_token: refresh_token
            }),
            {
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${access_token}`,
                },
                withCredentials: true
            }
        );

        dispatch(userSlice.actions.clear());
    } catch (e) {
        // @ts-ignore
        dispatch(messageQueueAction.errorMessage(e));
    }

    dispatch(authSlice.actions.logout());
    dispatch(messageQueueAction.addMessage(null, "dark", "Выход из аккаунта"));
}

/**
 * Установка авторизационных данных
 * @param access_token Токен доступа
 * @param refresh_token Токен обновления
 * @returns 
 */
export const setAuthData = (access_token, refresh_token) => async (dispatch) => {
    try {
        dispatch(authSlice.actions.loadingStart());
        dispatch(authSlice.actions.setAuthData({
            access_token: access_token,
            refresh_token: refresh_token
        }));
    } catch (e) {
        // @ts-ignore
        dispatch(messageQueueAction.errorMessage(e));
    }

    dispatch(authSlice.actions.loadingEnd());
};
