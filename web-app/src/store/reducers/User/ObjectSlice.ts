/* Библиотеки */
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { IObject } from "src/models/Project/IProjectResponseModel";

/* Локальные интерфейсы */
interface IUserObjectSlice extends IObject {
  isLoading: boolean;
}

/* Базовое состояние текущего слайса */
const initialState: IUserObjectSlice = {
  id: 0,
  cb_projects_id: 0,
  uuid: "",
  title: "",
  link: "",
  pattern: "",
  type: "",
  lat: 0,
  lng: 0,
  images: [],
  apartments: [],
  isLoading: false,
  date_delivery: "",
  created_at: "",
  updated_at: "",
  project: null
};

export const userObjectSlice = createSlice({
  name: "user_object_slice",
  initialState,
  reducers: {
    loadingStart(state: IUserObjectSlice) {
      state.isLoading = true;
    },

    loadingEnd(state: IUserObjectSlice) {
      state.isLoading = false;
    },

    clear(state: IUserObjectSlice) {
      state.id = 0;
      state.uuid = "";
      state.cb_projects_id = 0;
      state.pattern = "";
      state.apartments = [];
      state.images = [];
      state.project = null;
      state.date_delivery = "";
      state.updated_at = "";
      state.created_at = "";
      state.lat = 0;
      state.lng = 0;
      state.title = "";
      state.isLoading = false;
    },

    setObject(state: IUserObjectSlice, action: PayloadAction<IObject>) {
        for (const key in action.payload) {
            state[key] = action.payload[key];
        }
    },
  },
});

export default userObjectSlice.reducer;
