import { createSlice } from "@reduxjs/toolkit";
import { loginEmployee, loginHydration } from "./authAction";

let authSlice = createSlice({
    name: 'auth',
    initialState: {
        employee: null,
        isLoading: false

    },
    reducers: {
        addEmployee: (state, action) => {
            state.employee = action.payload;
            state.isLoading = false
        },
        removeEmployee: (state) => {
            state.employee = null;
            state.isLoading = false

        },

    },
    extraReducers: (builder) => {
        builder.addCase(loginEmployee.pending, (state) => {
            state.isLoading = true;
        }).addCase(loginEmployee.fulfilled, (state, action) => {
            console.log(action.payload, 'auth slice folder')
            state.employee = action.payload;
            state.isLoading = false;

        }).addCase(loginEmployee.rejected, (state) => {
            state.isLoading = false
        }).addCase(loginHydration.pending, (state) => {
            state.isLoading = true;

        }).addCase(loginHydration.fulfilled, (state, action) => {
            state.employee = action.payload;
            state.isLoading = false;
        }).addCase(loginHydration.rejected, (state) => {
            state.isLoading = false;

        })
    }
})


export let { addEmployee, removeEmployee } = authSlice.actions

export default authSlice.reducer

