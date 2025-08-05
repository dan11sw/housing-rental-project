import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { UserRole } from '../../constants/values/user.role.value';
import { IUserProfile } from "src/models/User/IUserModel";
import { empty } from "src/types/empty";
import store from "../store";
import { TokenUtil } from "src/utils/token";

export interface IUserSlice {
    company: empty | any;
    user: empty | IUserProfile;
    roles: empty | UserRole[];
    isLoading: boolean;
    error: empty | string;
}

/* Base state for current slice */
const initialState: IUserSlice = {
    company: null as null | {
        [item: string]: any
    },
    user: null,
    roles: [] as UserRole[],
    isLoading: false,
    error: undefined as string|undefined
};

/* Create a new slice for user API */
export const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        loadingStart(state) {
            state.isLoading = true;
        },

        loadingEnd(state) {
            state.isLoading = false;
        },

        clear(state) {
            state.company = null;
            state.roles = [];
            state.user = null;
            state.isLoading = false;
        },

        getUserRolesSuccess(state, action) {
            state.isLoading = false;
            state.error = "";

            if(action.payload) {
                state.roles = action.payload
            }
            state.roles ??= []
        },

        getUserInfo(state, action: PayloadAction<IUserProfile>){
            state.isLoading = true;
            state.error = "";

            if(action.payload){
                state.user = action.payload;
            }
        },

        getUserCompanySuccess(state, action) {
            state.isLoading = false;
            state.error = "";

            if (action.payload) {
                state.company = action.payload;
            }
        },

        updateCompanySuccess(state, action) {
            state.isLoading = false;
            state.error = "";

            if (action.payload) {
                state.company = {
                    ...state.company,
                    ...action.payload
                };
            }
            state.roles ??= []
        },

        setItemCompanyInfo(state, action) {
            state.isLoading = false;
            state.error = "";

            if (action.payload) {
                (state.company ??= {}).data[action.payload.item] = action.payload.value;
            }
        },
    },
});

export default userSlice.reducer;