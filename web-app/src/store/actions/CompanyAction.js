/* Context */
import { companySlice } from "../reducers/CompanySlice";
import messageQueueAction from "./MessageQueueAction";
import projectAction from "./User/ProjectAction";

/* HTTP */
import apiMainServer from "src/http/http.main-server";

/* Constants */
import CompanyApi from "src/constants/addresses/apis/company.api";
import { dataURLToBlob } from "src/utils/file";

const deleteManager = (data, cb) => async (dispatch) => {
    dispatch(companySlice.actions.loadingStart());

    try {
        const response = await apiMainServer.post(
            CompanyApi.delete_manager,
            JSON.stringify(data)
        );

        if (response.status != 200 && response.status != 201) {
            dispatch(messageQueueAction.addMessage(response.data.message, "error"));
            return;
        }

        cb();
    } catch (e) {
        dispatch(messageQueueAction.errorMessage(e));
    }

    dispatch(companySlice.actions.loadingEnd());
}

/**
 * Get all projects for define company
 * @param {string} uuid - uuid for company
 * @param {boolean} add - marker for add or init array
 * @param {number} count - count current array
 * @param {number} limit - limit for download data from server
 * @returns {Promise<any>}
 */
const getAllProjectsByCompany = (uuid, add = false, count = 0, limit = 10) => async (dispatch) => {
    dispatch(companySlice.actions.loadingStart());

    try {
        const response = await apiMainServer.post(
            CompanyApi.get_all_projects,
            JSON.stringify({
                uuid: uuid,
                count: count,
                limit: limit
            })
        );

        if (response.status != 200 && response.status != 201) {
            dispatch(messageQueueAction.addMessage(response.data.message, "error"));
            return;
        }

        if (add) {
            dispatch(companySlice.actions.getAllProjectsAddSuccess(response.data));
        } else {
            dispatch(companySlice.actions.getAllProjectsSuccess(response.data));
        }
    } catch (e) {
        dispatch(messageQueueAction.errorMessage(e));
    }

    dispatch(companySlice.actions.loadingEnd());
}

/**
 * Get all managers for define company
 * @param {string} uuid - uuid for company
 * @param {boolean} add - marker add or init
 * @param {number} count - count elements, there is in array now
 * @param {number} limit - limit download data
 * @returns {Promise<any>}
 */
const getAllManagersByCompany = (uuid, add = false, count = 0, limit = 10) => async (dispatch) => {
    dispatch(companySlice.actions.loadingStart());

    try {
        const response = await apiMainServer.post(
            CompanyApi.get_all_managers,
            JSON.stringify({
                uuid: uuid,
                count: count,
                limit: limit
            })
        );

        if (response.status != 200 && response.status != 201) {
            dispatch(messageQueueAction.addMessage(response.data.message, "error"));
            return;
        }

        if (add) {
            dispatch(companySlice.actions.getAllManagersAddSuccess(response.data));
        } else {
            dispatch(companySlice.actions.getAllManagersSuccess(response.data));
        }
    } catch (e) {
        dispatch(messageQueueAction.errorMessage(e));
    }

    dispatch(companySlice.actions.loadingEnd());
}

/**
 * Функция для обновления информации об объекте
 * @returns {Promise<any>}
 */
const projectInfoUpdate = (data, logo) => async (dispatch) => {
    dispatch(companySlice.actions.loadingStart());

    try {
        let response = await apiMainServer.post(
            CompanyApi.project_update,
            JSON.stringify(data)
        );

        if ((logo) && (!(response.status != 200 && response.status != 201))) {
            const formData = new FormData();

            formData.append("uuid", data.uuid);
            formData.append("logo", logo);

            response = await apiMainServer.post(
                CompanyApi.project_update_image,
                formData
            );
        }

        if (response.status != 200 && response.status != 201) {
            dispatch(messageQueueAction(response.data.message, "error"));
            return;
        }

        dispatch(messageQueueAction.addMessage(response, "success", "Информации о проекте успешно обновлена"));
        dispatch(companySlice.actions.updateProjectInfoItem(response.data));
    } catch (e) {
        dispatch(messageQueueAction.errorMessage(e));
    }

    dispatch(companySlice.actions.loadingEnd());
};

/**
 * Function for create project
 * @param {any} data - object for request
 * @param {File} logo - file logo for project
 * @returns {Promise<any>}
 */
const createProject = (data, logo, objects, cb) => async (dispatch) => {
    dispatch(companySlice.actions.loadingStart());

    try {
        // Подсчёт общего количества запросов (100 %)
        let count = 2 + objects.length
            + objects.reduce((accumulator, currentValue) => accumulator + currentValue.images.length, 0)
            + objects.reduce((accumulator, currentValue) => {
                const localCount = currentValue.apartments.reduce((acc, curr) => {
                    return acc + curr.images.length;
                }, 0);
                return accumulator + currentValue.apartments.length + localCount;
            }, 0);

        // Какой процент составляет чисто 1 от числа count
        const border = (1 * 100) / count;

        // Создание нового проекта
        let response = await apiMainServer.post(
            CompanyApi.create_project,
            JSON.stringify(data)
        );

        dispatch(companySlice.actions.addProgress({ progress: border }));
        dispatch(companySlice.actions.addProgress({ progress: border }));

        // Добавление изображения созданному проекту
        if ((logo) && (!(response.status != 200 && response.status != 201))) {
            const formData = new FormData();

            formData.append("logo", logo);
            formData.append("uuid", response.data.uuid);

            await apiMainServer.post(
                CompanyApi.project_update_image,
                formData
            );
        }

        dispatch(companySlice.actions.addProgress({ progress: border }));

        // Добавление новых объектов к проекту
        for (let i = 0; i < objects.length; i++) {
            const object = objects[i];

            // Создание нового проекта
            let createObjectResponse = await apiMainServer.post(
                CompanyApi.project_object_create,
                JSON.stringify({
                    project_uuid: response.data.uuid,
                    title: object.title,
                    link: object.file,
                    pattern: "",
                    type: "",
                    lat: object.coords.lat,
                    lng: object.coords.lng,
                    date_delivery: object.date_delivery
                })
            );

            dispatch(companySlice.actions.addProgress({ progress: border }));

            // Добавление изображений к созданному объекту
            if ((!(createObjectResponse.status != 200 && createObjectResponse.status != 201))) {
                for (let j = 0; j < objects[i].images.length; j++) {
                    const objectFile = dataURLToBlob(objects[i].images[j].data_url);

                    const formData = new FormData();
                    formData.append("image", objectFile);
                    formData.append("uuid", createObjectResponse.data.uuid);

                    await apiMainServer.post(
                        CompanyApi.project_object_add_image,
                        formData
                    );

                    dispatch(companySlice.actions.addProgress({ progress: border }));
                }
            }

            // Добавление квартир к созданному объекту
            for (let j = 0; j < objects[i].apartments.length; j++) {
                const apartment = objects[i].apartments[j];

                // Добавление новой квартиры к объекту
                let createApartmentResponse = await apiMainServer.post(
                    CompanyApi.project_object_apartment_create,
                    JSON.stringify({
                        object_uuid: createObjectResponse.data.uuid,
                        title: apartment.title,
                        description: apartment.description,
                        price_km: apartment.price_km,
                        price_all: apartment.price_all,
                        address: apartment.address
                    })
                );

                dispatch(companySlice.actions.addProgress({ progress: border }));

                // Добавление изображений к созданному объекту
                if ((!(createApartmentResponse.status != 200 && createApartmentResponse.status != 201))) {
                    for (let k = 0; k < apartment.images.length; k++) {
                        const localFile = dataURLToBlob(apartment.images[k].data_url);
                        const formData = new FormData();

                        formData.append("image", localFile);
                        formData.append("uuid", createApartmentResponse.data.uuid);

                        await apiMainServer.post(
                            CompanyApi.project_object_apartment_add_image,
                            formData
                        );

                        dispatch(companySlice.actions.addProgress({ progress: border }));
                    }
                }
            }
        }

        if (response.status != 200 && response.status != 201) {
            dispatch(messageQueueAction(response.data.message, "error"));
            return;
        }
        dispatch(messageQueueAction.addMessage(response, "success", "Новый проект успешно создан!"));
        cb();
    } catch (e) {
        dispatch(messageQueueAction.errorMessage(e));
    }

    dispatch(companySlice.actions.loadingEnd());
};

/**
 * Обновление объекта
 * @param {*} data Информация об объекте
 * @param {*} saveLogo Информация о изображениях, которые нужно загрузить
 * @param {*} deleteLogo Информация о изображениях, которые нужно удалить
 * @returns 
 */
const updateObject = (data, saveLogo, deleteLogo, cb) => async (dispatch) => {
    dispatch(companySlice.actions.loadingStart());

    try {
        // Подсчёт общего количества запросов (100 %)
        let count = 1 + saveLogo.length + deleteLogo.length;

        // Какой процент составляет чисто 1 от числа count
        const border = (1 * 100) / count;

        // Обновление проекта
        let response = await apiMainServer.post(
            CompanyApi.project_object_update,
            JSON.stringify(data)
        );

        dispatch(companySlice.actions.addProgress({ progress: border }));

        // Добавление новых изображений к объекту
        if ((saveLogo) && (!(response.status != 200 && response.status != 201))) {
            for (let i = 0; i < saveLogo.length; i++) {
                const logo = saveLogo[i].file;

                const formData = new FormData();
                formData.append("image", logo);
                formData.append("uuid", data.uuid);

                response = await apiMainServer.post(
                    CompanyApi.project_object_add_image,
                    formData
                );

                dispatch(companySlice.actions.addProgress({ progress: border }));
            }
        }

        // Удаление старых изображений объекта 
        if ((deleteLogo) && (!(response.status != 200 && response.status != 201))) {
            for (let i = 0; i < deleteLogo.length; i++) {
                const logo = deleteLogo[i];
                const local = {
                    project_uuid: data.project_uuid,
                    image_uuid: logo
                };

                response = await apiMainServer.post(
                    CompanyApi.project_object_delete_image,
                    JSON.stringify(local)
                );

                dispatch(companySlice.actions.addProgress({ progress: border }));
            }
        }

        if (response.status != 200 && response.status != 201) {
            dispatch(messageQueueAction(response.data.message, "error"));
            return;
        }
        dispatch(messageQueueAction.addMessage(response, "success", "Информация о проекте была обновлена!"));
        cb();
    } catch (e) {
        dispatch(messageQueueAction.errorMessage(e));
    }

    dispatch(companySlice.actions.loadingEnd());
}

/**
 * Добавление квартиры к объекту
 * @param {*} data Информация о квартире
 * @param {*} images Изображения квартиры
 * @returns 
 */
const addApartment = (data, images) => async (dispatch) => {
    dispatch(companySlice.actions.loadingStart());

    try {
        // Подсчёт общего количества запросов (100 %)
        let count = 1 + images.length;

        // Какой процент составляет чисто 1 от числа count
        const border = (1 * 100) / count;

        // Обновление проекта
        let response = await apiMainServer.post(
            CompanyApi.project_object_apartment_create,
            JSON.stringify(data)
        );

        dispatch(companySlice.actions.addProgress({ progress: border }));

        // Добавление новых изображений к объекту
        if ((images) && (!(response.status != 200 && response.status != 201))) {
            for (let i = 0; i < images.length; i++) {
                const logo = dataURLToBlob(images[i].data_url);

                const formData = new FormData();
                formData.append("image", logo);
                formData.append("uuid", response.data.uuid);

                const responseImage = await apiMainServer.post(
                    CompanyApi.project_object_apartment_add_image,
                    formData
                );

                dispatch(companySlice.actions.addProgress({ progress: border }));
            }
        }

        if (response.status != 200 && response.status != 201) {
            dispatch(messageQueueAction(response.data.message, "error"));
            return;
        }

        dispatch(projectAction.getObject(data.object_uuid));
        dispatch(messageQueueAction.addMessage(response, "success", "Новая квартира добавлена!"));
    } catch (e) {
        dispatch(messageQueueAction.errorMessage(e));
    }

    dispatch(companySlice.actions.loadingEnd());
}

/**
 * Обновление квартиры
 * @param {*} data Информация о квартире
 * @param {*} saveLogo Информация о изображениях, которые нужно загрузить
 * @param {*} deleteLogo Информация о изображениях, которые нужно удалить
 * @param {*} ctx Контекст выполнения операции
 * @returns 
 */
const updateApartment = (data, saveLogo, deleteLogo, ctx) => async (dispatch) => {
    dispatch(companySlice.actions.loadingStart());

    try {
        // Подсчёт общего количества запросов (100 %)
        let count = 1 + saveLogo.length + deleteLogo.length;

        // Какой процент составляет чисто 1 от числа count
        const border = (1 * 100) / count;

        // Обновление проекта
        let response = await apiMainServer.post(
            CompanyApi.project_object_apartment_update,
            JSON.stringify(data)
        );

        dispatch(companySlice.actions.addProgress({ progress: border }));

        // Добавление новых изображений к объекту
        if ((saveLogo) && (!(response.status != 200 && response.status != 201))) {
            for (let i = 0; i < saveLogo.length; i++) {
                const logo = saveLogo[i].file;

                const formData = new FormData();
                formData.append("image", logo);
                formData.append("uuid", data.uuid);

                response = await apiMainServer.post(
                    CompanyApi.project_object_apartment_add_image,
                    formData
                );

                dispatch(companySlice.actions.addProgress({ progress: border }));
            }
        }

        // Удаление старых изображений объекта 
        if ((deleteLogo) && (!(response.status != 200 && response.status != 201))) {
            for (let i = 0; i < deleteLogo.length; i++) {
                const logo = deleteLogo[i];
                const local = {
                    project_uuid: ctx.project_uuid,
                    company_uuid: ctx.company_uuid,
                    image_uuid: logo
                };

                response = await apiMainServer.post(
                    CompanyApi.project_object_apartment_delete_image,
                    JSON.stringify(local)
                );

                dispatch(companySlice.actions.addProgress({ progress: border }));
            }
        }

        if (response.status != 200 && response.status != 201) {
            dispatch(messageQueueAction(response.data.message, "error"));
            return;
        }

        dispatch(projectAction.getObject(data.object_uuid));
        dispatch(messageQueueAction.addMessage(response, "success", "Информация о квартире была изменена!"));
    } catch (e) {
        dispatch(messageQueueAction.errorMessage(e));
    }

    dispatch(companySlice.actions.loadingEnd());
}

/**
 * Удаление квартиры объекта
 * @param {*} data Информация о квартире, которую необходимо удалить
 * @returns 
 */
const deleteApartment = (data) => async (dispatch) => {
    dispatch(companySlice.actions.loadingStart());

    try {
        const response = await apiMainServer.post(
            CompanyApi.project_object_apartment_delete,
            JSON.stringify(data)
        );

        if (response.status != 200 && response.status != 201) {
            dispatch(messageQueueAction(response.data.message, "error"));
            return;
        }

        dispatch(projectAction.getObject(data.object_uuid));
        dispatch(messageQueueAction.addMessage(response, "dark", "Квартира удалена!"));
    } catch (e) {
        dispatch(messageQueueAction.errorMessage(e));
    }

    dispatch(companySlice.actions.loadingEnd());
}

/**
 * Удаление проекта компании
 * @param {*} data Данные для удаления проекта
 * @param {*} cb Функция, которую нужно вызвать после выполнения запроса
 * @returns 
 */
const deleteProject = (data, cb) => async (dispatch) => {
    dispatch(companySlice.actions.loadingStart());

    try {
        const response = await apiMainServer.post(
            CompanyApi.delete_project,
            JSON.stringify(data)
        );

        if (response.status != 200 && response.status != 201) {
            dispatch(messageQueueAction(response.data.message, "error"));
            return;
        }

        cb();
        dispatch(messageQueueAction.addMessage(response, "dark", "Проект удалён"));
    } catch (e) {
        dispatch(messageQueueAction.errorMessage(e));
    }

    dispatch(companySlice.actions.loadingEnd());
}

/**
 * Удаление объекта проекта
 * @param {*} data Данные для удаления проекта
 * @returns 
 */
const deleteObject = (data) => async (dispatch) => {
    dispatch(companySlice.actions.loadingStart());

    try {
        const response = await apiMainServer.post(
            CompanyApi.project_object_delete,
            JSON.stringify(data)
        );

        if (response.status != 200 && response.status != 201) {
            dispatch(messageQueueAction(response.data.message, "error"));
            return;
        }

        dispatch(projectAction.getProject(data.project_uuid));
        dispatch(messageQueueAction.addMessage(response, "dark", "Объект удалён!"));
    } catch (e) {
        dispatch(messageQueueAction.errorMessage(e));
    }

    dispatch(companySlice.actions.loadingEnd());
}

/**
 * Создание нового объекта
 * @param {*} data Информация об объекте
 * @param {*} apartments Информация о квартирах
 * @param {*} cb Функция обратного вызова
 * @returns 
 */
const createObject = (data, apartments, cb) => async (dispatch) => {
    dispatch(companySlice.actions.loadingStart());

    try {
        // Подсчёт общего количества запросов (100 %)
        let count = 1 + data.images.length + apartments.length
            + apartments.reduce((accumulator, currentValue) => accumulator + currentValue.images.length, 0);

        // Какой процент составляет чисто 1 от числа count
        const border = (1 * 100) / count;

        // Создание нового проекта
        let response = await apiMainServer.post(
            CompanyApi.project_object_create,
            JSON.stringify({
                ...data,
                images: undefined
            })
        );

        dispatch(companySlice.actions.addProgress({ progress: border }));

        // Добавление изображений к созданному объекту
        if ((data.images) && (!(response.status != 200 && response.status != 201))) {
            for (let i = 0; i < data.images.length; i++) {
                const image = dataURLToBlob(data.images[i].data_url);
                const formData = new FormData();

                formData.append("image", image);
                formData.append("uuid", response.data.uuid);

                const localResponse = await apiMainServer.post(
                    CompanyApi.project_object_add_image,
                    formData
                );

                dispatch(companySlice.actions.addProgress({ progress: border }));
            }
        }

        // Добавление квартир к созданному объекту
        for (let j = 0; j < apartments.length; j++) {
            const apartment = apartments[j];

            // Добавление новой квартиры к объекту
            let createApartmentResponse = await apiMainServer.post(
                CompanyApi.project_object_apartment_create,
                JSON.stringify({
                    object_uuid: response.data.uuid,
                    title: apartment.title,
                    description: apartment.description,
                    price_km: apartment.price_km,
                    price_all: apartment.price_all,
                    address: apartment.address
                })
            );

            dispatch(companySlice.actions.addProgress({ progress: border }));

            // Добавление изображений к созданной квартире
            if ((!(createApartmentResponse.status != 200 && createApartmentResponse.status != 201))) {
                for (let k = 0; k < apartment.images.length; k++) {
                    const localFile = dataURLToBlob(apartment.images[k].data_url);
                    const formData = new FormData();

                    formData.append("image", localFile);
                    formData.append("uuid", createApartmentResponse.data.uuid);

                    await apiMainServer.post(
                        CompanyApi.project_object_apartment_add_image,
                        formData
                    );

                    dispatch(companySlice.actions.addProgress({ progress: border }));
                }
            }
        }

        if (response.status != 200 && response.status != 201) {
            dispatch(messageQueueAction(response.data.message, "error"));
            return;
        }
        dispatch(messageQueueAction.addMessage(response, "success", "Объект создан"));
        cb();
    } catch (e) {
        dispatch(messageQueueAction.errorMessage(e));
    }

    dispatch(companySlice.actions.loadingEnd());
};


/**
 * Function for clear local information about company
 * @returns {Promise<void>}
 */
const clearCompanyInformation = () => async (dispatch) => {
    dispatch(companySlice.actions.clear());
}

const companyAction = {
    getAllProjectsByCompany,
    getAllManagersByCompany,
    deleteManager,
    createProject,
    deleteObject,
    updateObject,
    deleteProject,
    addApartment,
    createObject,
    updateApartment,
    deleteApartment,
    projectInfoUpdate,
    clearCompanyInformation
};

export default companyAction;