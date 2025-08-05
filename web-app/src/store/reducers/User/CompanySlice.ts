/* Библиотеки */
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { ICompanyGetResponse } from "src/models/Company/ICompanyGetResponse";

/* Локальные интерфейсы */
interface IUserCompanySlice extends ICompanyGetResponse {
  isLoading: boolean;
}

/* Базовое состояние текущего слайса */
const initialState: IUserCompanySlice = {
    uuid: "",
    data: null,
    isLoading: false,
    created_at: "",
    updated_at: ""
};

export const userCompanySlice = createSlice({
  name: "user_company_slice",
  initialState,
  reducers: {
    loadingStart(state: IUserCompanySlice) {
      state.isLoading = true;
    },

    loadingEnd(state: IUserCompanySlice) {
      state.isLoading = false;
    },

    clear(state: IUserCompanySlice) {
      state.uuid = "";
      state.data = null;
      state.updated_at = "";
      state.created_at = "";
      state.isLoading = false;
    },

    setCompany(state: IUserCompanySlice, action: PayloadAction<ICompanyGetResponse>) {
        for (const key in action.payload) {
            state[key] = action.payload[key];
        }
    },
  },
});

export default userCompanySlice.reducer;
