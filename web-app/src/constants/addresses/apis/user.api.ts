export const UserBaseApi = "/user";

const UserApi = {
    get_user_company: `${UserBaseApi}/company/get`,
    get_user_roles: `${UserBaseApi}/role/get/all`,
    get_user_profile: `${UserBaseApi}/profile/get`,
    project_get_all : `${UserBaseApi}/project/get/all`,
    builder_get_all: `${UserBaseApi}/builder/get/all`,
    builder_short_get_all: `${UserBaseApi}/builder/short/get/all`,
    project_get: `${UserBaseApi}/project/get`,
    object_get: `${UserBaseApi}/object/get`,
    apartment_get: `${UserBaseApi}/apartment/get`,
    builder_get: `${UserBaseApi}/builder/get`,
    subject_filter_get_all: `${UserBaseApi}/subject/object/get/all`
};

export default UserApi;