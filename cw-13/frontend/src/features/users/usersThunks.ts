import { createAsyncThunk } from "@reduxjs/toolkit";
import { axiosApi } from "../../axiosApi.ts";
import type { GlobalError, LoginMutation, RegisterMutation, User, ValidationError } from "../../types";
import { isAxiosError } from "axios";
import { toast } from "react-toastify";

export const register = createAsyncThunk<User, RegisterMutation, { rejectValue: ValidationError }>(
    'users/register',
    async (registerMutation, { rejectWithValue }) => {
        try {
            const formData = new FormData();
            formData.append('email', registerMutation.email);
            formData.append('password', registerMutation.password);
            formData.append('displayName', registerMutation.displayName);

            if (registerMutation.avatar instanceof File) {
                formData.append('avatar', registerMutation.avatar);
            }
            console.log('Аватар в FormData:', formData.get('avatar'));
            const response = await axiosApi.post<{ user: User; message: string }>('/users', formData);

            if (response.data.message) {
                toast.success(response.data.message);
            }

            return response.data.user;
        } catch (e) {
                if (isAxiosError(e) && e.response && e.response.status === 400) {
                return rejectWithValue(e.response.data as ValidationError);
            }
            throw e;
        }
    }
);

export const login = createAsyncThunk<User, LoginMutation, { rejectValue: GlobalError }>(
    'users/login',
    async (loginMutation, { rejectWithValue }) => {
        try {
            const response = await axiosApi.post<{ user: User; message: string }>('/users/sessions', loginMutation);
            toast.success(response.data.message);
            return response.data.user;
        } catch (e) {
            if (isAxiosError(e) && e.response && e.response.status === 400) {
                return rejectWithValue(e.response.data as GlobalError);
            }
            throw e;
        }
    }
);

export const googleLogin = createAsyncThunk<User, string, { rejectValue: GlobalError }>(
    'users/googleLogin',
    async (credential, { rejectWithValue }) => {
        try {
            const response = await axiosApi.post<{ user: User; message: string }>('/users/google', { credential });
            toast.success(response.data.message);
            return response.data.user;
        } catch (e) {
            if (isAxiosError(e) && e.response && e.response.status === 400) {
                return rejectWithValue(e.response.data as GlobalError);
            }
            throw e;
        }
    }
);