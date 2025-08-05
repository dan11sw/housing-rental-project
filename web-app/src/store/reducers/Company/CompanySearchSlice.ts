/* Библиотеки */
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ICompanySearchResponse } from "src/models/Company/ICompanySearchResponse";

/* Локальные интерфейсы */
interface ICompanySearchModel extends ICompanySearchResponse {
    isLoading: boolean
}

/* Базовое состояние текущего слайса */
const initialState: ICompanySearchModel = {
    count: 0,
    companies: [],
    isLoading: false
};

export const companiesSearchSlice = createSlice({
    name: "companies_search_slice",
    initialState,
    reducers: {
        loadingStart(state: ICompanySearchModel) {
            state.isLoading = true;
        },

        loadingEnd(state: ICompanySearchModel) {
            state.isLoading = false;
        },

        clear(state: ICompanySearchModel) {
            state.companies = [];
            state.count = 0;
            state.isLoading = false;
        },

        addCompany(state: ICompanySearchModel, action: PayloadAction<ICompanySearchResponse>) {
            if (action.payload && state.companies) {
                state.companies = state.companies.concat(action.payload.companies || []);
            }
        },

        initCompanies(state: ICompanySearchModel, action: PayloadAction<ICompanySearchResponse>){
            if (action.payload) {
                state.companies = action.payload.companies || [];
            }
        }
    },
});

export default companiesSearchSlice.reducer;