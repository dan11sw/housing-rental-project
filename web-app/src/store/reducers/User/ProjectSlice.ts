/* Библиотеки */
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { IProject } from "src/models/Project/IProjectResponseModel";

/* Локальные интерфейсы */
interface IUserProjectSlice extends IProject {
  isLoading: boolean;
}

/* Базовое состояние текущего слайса */
const initialState: IUserProjectSlice = {
  id: 0,
  uuid: "",
  company_uuid: "",
  data: null,
  company_data: null,
  objects: [],
  manager: null,
  isLoading: false,
  created_at: "",
};

export const userProjectSlice = createSlice({
  name: "user_project_slice",
  initialState,
  reducers: {
    loadingStart(state: IUserProjectSlice) {
      state.isLoading = true;
    },

    loadingEnd(state: IUserProjectSlice) {
      state.isLoading = false;
    },

    clear(state: IUserProjectSlice) {
      state.id = 0;
      state.uuid = "";
      state.company_uuid = "";
      state.company_data = null;
      state.objects = [];
      state.data = null;
      state.manager = null;
      state.isLoading = false;
    },

    setProject(state: IUserProjectSlice, action: PayloadAction<IProject>) {
      state.id = action.payload.id || 0;
      state.uuid = action.payload.uuid || "";
      state.data = action.payload.data || null;
      state.company_uuid = action.payload.company_uuid || "";
      state.company_data = action.payload.company_data || null;
      state.objects = action.payload.objects || [];
      state.manager = action.payload.manager || null;
      state.created_at = action.payload.created_at || "";
    },
  },
});

export default userProjectSlice.reducer;
