import { createAsyncThunk } from '@reduxjs/toolkit';
import { axiosApi } from '../../axiosApi';
import type { Establishment, EstablishmentMutation } from '../../types';
import type { RootState } from '../../app/store';

export const fetchEstablishments = createAsyncThunk<Establishment[]>(
    'establishments/fetchAll',
    async () => {
        const response = await axiosApi.get<Establishment[]>('/establishments');
        return response.data;
    }
);

export const fetchOneEstablishment = createAsyncThunk<Establishment, string>(
    'establishments/fetchOne',
    async (id) => {
        const response = await axiosApi.get<Establishment>(`/establishments/${id}`);
        return response.data;
    }
);

export const createEstablishment = createAsyncThunk<void, EstablishmentMutation, { state: RootState }>(
    'establishments/create',
    async (establishmentMutation, { getState }) => {
        const formData = new FormData();
        formData.append('title', establishmentMutation.title);
        formData.append('description', establishmentMutation.description);
        formData.append('agreement', establishmentMutation.agreement.toString());

        if (establishmentMutation.mainImage) {
            formData.append('mainImage', establishmentMutation.mainImage);
        }

        const token = getState().users.user?.token;

        await axiosApi.post('/establishments', formData, {
            headers: { 'Authorization': token }
        });
    }
);

export const deleteEstablishment = createAsyncThunk<void, string, { state: RootState }>(
    'establishments/delete',
    async (id, { getState }) => {
        const token = getState().users.user?.token;

        await axiosApi.delete(`/establishments/${id}`, {
            headers: { 'Authorization': token }
        });
    }
);