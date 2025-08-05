/* Контекст */
import { managerInfoSlice } from "src/store/reducers/Manager/ManagerInfoSlice";
import messageQueueAction from "../MessageQueueAction";

/* HTTP */
import apiMainServer from "src/http/http.main-server";

/* Константы */
import UserApi from "src/constants/addresses/apis/user.api";

/* Слайс */
import { projectSearchSlice } from "src/store/reducers/Project/ProjectSearchSlice";


/**
 * Получение всех проектов
 * @param {boolean} add - маркер для инициализации или добавления данных в массив проектов
 * @param {number} count - количество элементов массива
 * @param {number} limit - количество элементов, которые необходимо загрузить
 * @returns {Promise<any>}
 */
const getAllProjects = (count = 0, limit = 10, add = false) => async (dispatch) => {
    dispatch(projectSearchSlice.actions.loadingStart());

    try {
        const response = await apiMainServer.post(
            UserApi.project_get_all,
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
            dispatch(projectSearchSlice.actions.addProjects(response.data));
        } else {
            dispatch(projectSearchSlice.actions.initProjects(response.data));
        }
    } catch (e: any) {
        dispatch(messageQueueAction.errorMessage(e));
    }

    dispatch(projectSearchSlice.actions.loadingEnd());
}


const projectSearchAction = {
  getAllProjects,
};

export default projectSearchAction;
