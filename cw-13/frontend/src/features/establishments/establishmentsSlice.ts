import { createSlice } from '@reduxjs/toolkit';
import type {Establishment} from '../../types';
import { fetchEstablishments, fetchOneEstablishment, createEstablishment } from './establishmentsThunks';

interface EstablishmentsState {
    items: Establishment[];
    oneEstablishment: Establishment | null;
    fetchLoading: boolean;
    singleLoading: boolean;
    createLoading: boolean;
}

const initialState: EstablishmentsState = {
    items: [],
    oneEstablishment: null,
    fetchLoading: false,
    singleLoading: false,
    createLoading: false,
};

export const establishmentsSlice = createSlice({
    name: 'establishments',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchEstablishments.pending, (state) => {
            state.fetchLoading = true;
        });
        builder.addCase(fetchEstablishments.fulfilled, (state, { payload }) => {
            state.fetchLoading = false;
            state.items = payload;
        });
        builder.addCase(fetchEstablishments.rejected, (state) => {
            state.fetchLoading = false;
        });

        builder.addCase(fetchOneEstablishment.pending, (state) => {
            state.oneEstablishment = null;
            state.singleLoading = true;
        });
        builder.addCase(fetchOneEstablishment.fulfilled, (state, { payload }) => {
            state.singleLoading = false;
            state.oneEstablishment = payload;
        });
        builder.addCase(fetchOneEstablishment.rejected, (state) => {
            state.singleLoading = false;
        });

        builder.addCase(createEstablishment.pending, (state) => {
            state.createLoading = true;
        });
        builder.addCase(createEstablishment.fulfilled, (state) => {
            state.createLoading = false;
        });
        builder.addCase(createEstablishment.rejected, (state) => {
            state.createLoading = false;
        });
    },
});

export const establishmentsReducer = establishmentsSlice.reducer;