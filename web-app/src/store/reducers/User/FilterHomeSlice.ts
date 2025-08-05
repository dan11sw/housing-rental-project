/* Библиотеки */
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { IManagerCompanyModel, IManagerProjectInfoModel } from "src/models/Manager/IManagerCompany";
import { IFilterHome } from "src/models/User/IFilterHome";

/* Локальные интерфейсы */
interface IUserFilterHomeSlice extends IFilterHome {
    isLoading: boolean
}

/* Базовое состояние текущего слайса */
const initialState: IUserFilterHomeSlice = {
    objects:        [],
    isLoading:      false
};

export const userFilterHomeSlice = createSlice({
    name: "user_filter_home_slice",
    initialState,
    reducers: {
        loadingStart(state: IUserFilterHomeSlice) {
            state.isLoading = true;
        },

        loadingEnd(state: IUserFilterHomeSlice) {
            state.isLoading = false;
        },

        clear(state: IUserFilterHomeSlice) {
            state.objects = [];
            state.isLoading = false;
        },

        setEmptyArray(state: IUserFilterHomeSlice) {
            state.objects = [];
        },

        setData(state: IUserFilterHomeSlice, action: PayloadAction<IFilterHome>) {
            state.objects = action.payload.objects;
        },
    },
});

export default userFilterHomeSlice.reducer;