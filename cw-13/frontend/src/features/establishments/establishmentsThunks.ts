import { createAsyncThunk } from '@reduxjs/toolkit';
import { axiosApi } from '../../axiosApi';
import type {Establishment, EstablishmentMutation} from '../../types';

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

export const createEstablishment = createAsyncThunk<void, EstablishmentMutation>(
    'establishments/create',
    async (establishmentMutation) => {
        const formData = new FormData();
        formData.append('title', establishmentMutation.title);
        formData.append('description', establishmentMutation.description);
        formData.append('agreement', establishmentMutation.agreement.toString());

        if (establishmentMutation.mainImage) {
            formData.append('mainImage', establishmentMutation.mainImage);
        }

        await axiosApi.post('/establishments', formData);
    }
);

export const deleteEstablishment = createAsyncThunk<void, string>(
    'establishments/delete',
    async (id) => {
        await axiosApi.delete(`/establishments/${id}`);
    }
);