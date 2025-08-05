/* Контекст */
import { managerInfoSlice } from "src/store/reducers/Manager/ManagerInfoSlice";
import messageQueueAction from "../MessageQueueAction";

/* HTTP */
import apiMainServer from "src/http/http.main-server";

/* Константы */
import UserApi from "src/constants/addresses/apis/user.api";

/* Слайс */
import { projectSearchSlice } from "src/store/reducers/Project/ProjectSearchSlice";
import { userProjectSlice } from "src/store/reducers/User/ProjectSlice";
import { userObjectSlice } from "src/store/reducers/User/ObjectSlice";
import { userApartmentSlice } from "src/store/reducers/User/ApartmentSlice";
import { userCompanySlice } from "src/store/reducers/User/CompanySlice";
import { userFilterHomeSlice } from "src/store/reducers/User/FilterHomeSlice";
import { IFilterHomeRequest } from "src/models/User/IFilterHome";

/**
 * Получение информации о компании
 * @param {string} uuid - Идентификатор квартиры
 * @returns {Promise<any>}
 */
const getCompany = (uuid: string) => async (dispatch) => {
  dispatch(userCompanySlice.actions.loadingStart());

  try {
    const response = await apiMainServer.post(
      UserApi.builder_get,
      JSON.stringify({ uuid })
    );

    if (response.status != 200 && response.status != 201) {
      dispatch(messageQueueAction.addMessage(response.data.message, "error"));
      return;
    }

    dispatch(userCompanySlice.actions.setCompany(response.data));
  } catch (e: any) {
    dispatch(messageQueueAction.errorMessage(e));
  }

  dispatch(userCompanySlice.actions.loadingEnd());
};

/**
 * Получение информации о проекте
 * @param {string} uuid - Идентификатор проекта
 * @returns {Promise<any>}
 */
const getProject = (uuid: string) => async (dispatch) => {
  dispatch(userProjectSlice.actions.loadingStart());

  try {
    const response = await apiMainServer.post(
      UserApi.project_get,
      JSON.stringify({ uuid })
    );

    if (response.status != 200 && response.status != 201) {
      dispatch(messageQueueAction.addMessage(response.data.message, "error"));
      return;
    }

    dispatch(userProjectSlice.actions.setProject(response.data));
  } catch (e: any) {
    dispatch(messageQueueAction.errorMessage(e));
  }

  dispatch(userProjectSlice.actions.loadingEnd());
};

/**
 * Получение информации о объекте
 * @param {string} uuid - Идентификатор объекта
 * @returns {Promise<any>}
 */
const getObject = (uuid: string) => async (dispatch) => {
  dispatch(userObjectSlice.actions.loadingStart());

  try {
    const response = await apiMainServer.post(
      UserApi.object_get,
      JSON.stringify({ uuid })
    );

    if (response.status != 200 && response.status != 201) {
      dispatch(messageQueueAction.addMessage(response.data.message, "error"));
      return;
    }

    dispatch(userObjectSlice.actions.setObject(response.data));
  } catch (e: any) {
    dispatch(messageQueueAction.errorMessage(e));
  }

  dispatch(userObjectSlice.actions.loadingEnd());
};

/**
 * Получение информации о квартире
 * @param {string} uuid - Идентификатор квартиры
 * @returns {Promise<any>}
 */
const getApartment = (uuid: string) => async (dispatch) => {
  dispatch(userApartmentSlice.actions.loadingStart());

  try {
    const response = await apiMainServer.post(
      UserApi.apartment_get,
      JSON.stringify({ uuid })
    );

    if (response.status != 200 && response.status != 201) {
      dispatch(messageQueueAction.addMessage(response.data.message, "error"));
      return;
    }

    dispatch(userApartmentSlice.actions.setApartment(response.data));
  } catch (e: any) {
    dispatch(messageQueueAction.errorMessage(e));
  }

  dispatch(userApartmentSlice.actions.loadingEnd());
};

/**
 * Получение объектов по фильтру
 * @param {string} uuid - Идентификатор квартиры
 * @returns {Promise<any>}
 */
const getSubjectFilter = (data: IFilterHomeRequest) => async (dispatch) => {
  dispatch(userFilterHomeSlice.actions.loadingStart());
  dispatch(userFilterHomeSlice.actions.setEmptyArray());
  
  try {
    data.max_price = Number(data.max_price);
    data.min_price = Number(data.min_price);

    const response = await apiMainServer.post(
      UserApi.subject_filter_get_all,
      JSON.stringify(data)
    );

    if (response.status != 200 && response.status != 201) {
      dispatch(messageQueueAction.addMessage(response.data.message, "error"));
      return;
    }

    dispatch(userFilterHomeSlice.actions.setData(response.data));
  } catch (e: any) {
    dispatch(messageQueueAction.errorMessage(e));
  }

  dispatch(userFilterHomeSlice.actions.loadingEnd());
};

/**
 * Очистка данных в проекте
 * @returns {Promise<any>}
 */
const clearProject = () => async (dispatch) => {
  dispatch(userProjectSlice.actions.clear());
};

/**
 * Очистка данных в объекте
 * @returns {Promise<any>}
 */
const clearObject = () => async (dispatch) => {
  dispatch(userObjectSlice.actions.clear());
};

const projectAction = {
  getCompany,
  getProject,
  clearProject,
  getObject,
  clearObject,
  getApartment,
  getSubjectFilter
};

export default projectAction;
