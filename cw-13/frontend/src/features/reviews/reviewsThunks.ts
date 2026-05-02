import { createAsyncThunk } from '@reduxjs/toolkit';
import { axiosApi } from '../../axiosApi';
import type {Review, ReviewMutation} from '../../types';
import { fetchOneEstablishment } from '../establishments/establishmentsThunks';
import type {RootState} from '../../app/store';

export const fetchReviews = createAsyncThunk<Review[], string>(
    'reviews/fetchByEstablishment',
    async (establishmentId) => {
        const response = await axiosApi.get<Review[]>(`/reviews?establishment=${establishmentId}`);
        return response.data;
    }
);

export const createReview = createAsyncThunk<void, ReviewMutation, { state: RootState }>(
    'reviews/create',
    async (reviewMutation, { dispatch, getState }) => {
         const token = getState().users.user?.token;

        await axiosApi.post('/reviews', reviewMutation, {
            headers: { 'Authorization': token }
        });
        dispatch(fetchOneEstablishment(reviewMutation.establishment));
        dispatch(fetchReviews(reviewMutation.establishment));
    }
);

export const deleteReview = createAsyncThunk<void, { reviewId: string; establishmentId: string }>(
    'reviews/delete',
    async ({ reviewId, establishmentId }, { dispatch }) => {
        await axiosApi.delete(`/reviews/${reviewId}`);
        dispatch(fetchOneEstablishment(establishmentId));
        dispatch(fetchReviews(establishmentId));
    }
);