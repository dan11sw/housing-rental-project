/* Библиотеки */
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { IManagerCompanyModel, IManagerProjectInfoModel } from "src/models/Manager/IManagerCompany";
import { IProjectResponseModel } from "src/models/Project/IProjectResponseModel";

/* Локальные интерфейсы */
interface IProjectSearchSlice extends IProjectResponseModel {
    isLoading: boolean
}

/* Базовое состояние текущего слайса */
const initialState: IProjectSearchSlice = {
    count: 0,
    projects: [],
    isLoading: false
};

export const projectSearchSlice = createSlice({
    name: "project_search_slice",
    initialState,
    reducers: {
        loadingStart(state: IProjectSearchSlice) {
            state.isLoading = true;
        },

        loadingEnd(state: IProjectSearchSlice) {
            state.isLoading = false;
        },

        clear(state: IProjectSearchSlice) {
            state.projects = [];
            state.count = 0;
            state.isLoading = false;
        },

        addProjects(state: IProjectSearchSlice, action: PayloadAction<IProjectResponseModel>) {
            if (action.payload && state.projects) {
                state.projects = state.projects.concat(action.payload.projects || []);
            }
        },

        initProjects(state: IProjectSearchSlice, action: PayloadAction<IProjectResponseModel>){
            if (action.payload) {
                state.projects = action.payload.projects || [];
            }
        }
    },
});

export default projectSearchSlice.reducer;