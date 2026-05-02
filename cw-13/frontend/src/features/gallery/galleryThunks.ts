import { createAsyncThunk } from '@reduxjs/toolkit';
import { axiosApi } from '../../axiosApi';
import type { GalleryPhoto, GalleryMutation } from '../../types';
import type { RootState } from '../../app/store';

export const fetchGallery = createAsyncThunk<GalleryPhoto[], string>(
    'gallery/fetchAll',
    async (establishmentId) => {
        const response = await axiosApi.get<GalleryPhoto[]>(`/galleries/${establishmentId}`);
        return response.data;
    }
);

export const uploadPhotos = createAsyncThunk<void, GalleryMutation, { state: RootState }>(
    'gallery/upload',
    async (galleryMutation, { getState }) => {
        const formData = new FormData();
        const token = getState().users.user?.token;

        formData.append('establishment', galleryMutation.establishment);
        Array.from(galleryMutation.images).forEach((file) => {
            formData.append('images', file);
        });

        await axiosApi.post('/galleries', formData, {
            headers: {
                'Authorization': token,
                'Content-Type': 'multipart/form-data'
            }
        });
    }
);

export const deleteGalleryImage = createAsyncThunk<void, string, { state: RootState }>(
    'gallery/deleteImage',
    async (imageId, { getState }) => {
        const token = getState().users.user?.token;

        await axiosApi.delete(`/galleries/${imageId}`, {
            headers: { 'Authorization': token }
        });
    }
);