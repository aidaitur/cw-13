import { createSlice } from '@reduxjs/toolkit';
import type {GalleryPhoto} from '../../types';
import { fetchGallery, uploadPhotos } from './galleryThunks';

interface GalleryState {
    items: GalleryPhoto[];
    fetchLoading: boolean;
    uploadLoading: boolean;
}

const initialState: GalleryState = {
    items: [],
    fetchLoading: false,
    uploadLoading: false,
};

export const gallerySlice = createSlice({
    name: 'gallery',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchGallery.pending, (state) => {
            state.fetchLoading = true;
        });
        builder.addCase(fetchGallery.fulfilled, (state, { payload }) => {
            state.fetchLoading = false;
            state.items = payload;
        });
        builder.addCase(fetchGallery.rejected, (state) => {
            state.fetchLoading = false;
        });

        builder.addCase(uploadPhotos.pending, (state) => {
            state.uploadLoading = true;
        });
        builder.addCase(uploadPhotos.fulfilled, (state) => {
            state.uploadLoading = false;
        });
        builder.addCase(uploadPhotos.rejected, (state) => {
            state.uploadLoading = false;
        });
    },
});

export const galleryReducer = gallerySlice.reducer;