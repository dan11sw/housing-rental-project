export const ProjectApiBase = "/project";
export const ObjectApiBase = "/object";
export const CompanyApiBase = "/company";

const CompanyApi = {
    get_all_projects: `${CompanyApiBase}${ProjectApiBase}/get/all`,
    get_all_managers: `${CompanyApiBase}/manager/get/all`,
    get_manager: `${CompanyApiBase}/manager/get`,
    delete_manager: `${CompanyApiBase}/manager/delete`,
    create_project: `${CompanyApiBase}${ProjectApiBase}/create`,
    delete_project: `${CompanyApiBase}${ProjectApiBase}/delete`,

    /* CRUD для проектов компании */
    project_update_image: `${CompanyApiBase}${ProjectApiBase}/update/image`,
    project_update: `${CompanyApiBase}${ProjectApiBase}/update`,

    /* CRUD для компании */
    update_image: `${CompanyApiBase}/update/image`,
    update: `${CompanyApiBase}/update`,

    /* Project */
    project_object_create: `${CompanyApiBase}${ProjectApiBase}${ObjectApiBase}/create`,
    project_object_delete: `${CompanyApiBase}${ProjectApiBase}${ObjectApiBase}/delete`,
    project_object_update: `${CompanyApiBase}${ProjectApiBase}${ObjectApiBase}/update`,
    project_object_add_image: `${CompanyApiBase}${ProjectApiBase}${ObjectApiBase}/add/image`,
    project_object_delete_image: `${CompanyApiBase}${ProjectApiBase}${ObjectApiBase}/delete/image`,
    project_object_apartment_create: `${CompanyApiBase}${ProjectApiBase}${ObjectApiBase}/apartment/create`,
    project_object_apartment_update: `${CompanyApiBase}${ProjectApiBase}${ObjectApiBase}/apartment/update`,
    project_object_apartment_add_image: `${CompanyApiBase}${ProjectApiBase}${ObjectApiBase}/apartment/add/image`,
    project_object_apartment_delete_image: `${CompanyApiBase}${ProjectApiBase}${ObjectApiBase}/apartment/delete/image`,
    project_object_apartment_delete: `${CompanyApiBase}${ProjectApiBase}${ObjectApiBase}/apartment/delete`
};

export default CompanyApi;