import { createSlice } from '@reduxjs/toolkit';
import type {Review} from '../../types';
import { fetchReviews } from './reviewsThunks';

interface ReviewsState {
    items: Review[];
    fetchLoading: boolean;
    createLoading: boolean;
}

const initialState: ReviewsState = {
    items: [],
    fetchLoading: false,
    createLoading: false,
};

export const reviewsSlice = createSlice({
    name: 'reviews',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchReviews.pending, (state) => {
            state.fetchLoading = true;
        });
        builder.addCase(fetchReviews.fulfilled, (state, { payload }) => {
            state.fetchLoading = false;
            state.items = payload;
        });
        builder.addCase(fetchReviews.rejected, (state) => {
            state.fetchLoading = false;
        });
    },
});

export const reviewsReducer = reviewsSlice.reducer;