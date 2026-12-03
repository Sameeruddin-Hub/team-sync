import { createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "../../../../config/axiosInstance";

export let loginEmployee = createAsyncThunk('auth/login',
    async (credentials, thunkApi) => {
        try {
            let res = await api.post('/auth/login', credentials)
            localStorage.setItem('accesstoken', res.data.acc)
            console.log(res.data)

            return res.data?.data
        } catch (error) {
            return thunkApi.rejectWithValue(error);
        }
    }
)

export let loginHydration = createAsyncThunk('auth/hydrate',
    async (_, thunkApi) => {
        try {
            let res = await api.get('/auth/me');
            console.log(res, 'from the auth-hydration')
            return res.data.user
        } catch (error) {
            return thunkApi.rejectWithValue(error)
        }
    })