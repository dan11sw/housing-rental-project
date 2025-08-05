/* Библиотеки */
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { IApartment, IObject } from "src/models/Project/IProjectResponseModel";

/* Локальные интерфейсы */
interface IUserApartmentSlice extends IApartment {
  isLoading: boolean;
}

/* Базовое состояние текущего слайса */
const initialState: IUserApartmentSlice = {
  id: 0,
  cb_entities_id: 0,
  uuid: "",
  title: "",
  description: "",
  price_all: 0,
  price_km: 0,
  address: "",
  manager: null,
  images: [],
  isLoading: false,
  created_at: "",
  updated_at: ""
};

export const userApartmentSlice = createSlice({
  name: "user_apartment_slice",
  initialState,
  reducers: {
    loadingStart(state: IUserApartmentSlice) {
      state.isLoading = true;
    },

    loadingEnd(state: IUserApartmentSlice) {
      state.isLoading = false;
    },

    clear(state: IUserApartmentSlice) {
      state.id = 0;
      state.uuid = "";
      state.description = "";
      state.images = [];
      state.title = "";
      state.manager = null;
      state.created_at = "";
      state.updated_at = "";
      state.isLoading = false;
    },

    setApartment(
      state: IUserApartmentSlice,
      action: PayloadAction<IApartment>
    ) {
      for (const key in action.payload) {
        state[key] = action.payload[key];
      }
    },
  },
});

export default userApartmentSlice.reducer;
