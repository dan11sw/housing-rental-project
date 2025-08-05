/* Контекст */
import messageQueueAction from "../MessageQueueAction";

/* HTTP */
import apiMainServer from "src/http/http.main-server";

/* Константы */
import UserApi from "src/constants/addresses/apis/user.api";

/* Слайс */
import { companiesSearchSlice } from "src/store/reducers/Company/CompanySearchSlice";


/**
 * Получение всех компаний застройщиков
 * @param {boolean} add - маркер для инициализации или добавления данных в массив проектов
 * @param {number} count - количество элементов массива
 * @param {number} limit - количество элементов, которые необходимо загрузить
 * @returns {Promise<any>}
 */
const getAllCompanies = (count = 0, limit = 10, add = false) => async (dispatch) => {
    dispatch(companiesSearchSlice.actions.loadingStart());

    try {
        const response = await apiMainServer.post(
            UserApi.builder_get_all,
            JSON.stringify({
                count: count,
                limit: limit
            })
        );

        if (response.status != 200 && response.status != 201) {
            dispatch(messageQueueAction.addMessage(response.data.message, "error"));
            return;
        }

        if (add) {
            dispatch(companiesSearchSlice.actions.addCompany(response.data));
        } else {
            dispatch(companiesSearchSlice.actions.initCompanies(response.data));
        }
    } catch (e: any) {
        dispatch(messageQueueAction.errorMessage(e));
    }

    dispatch(companiesSearchSlice.actions.loadingEnd());
}


const companySearchAction = {
  getAllCompanies,
};

export default companySearchAction;
