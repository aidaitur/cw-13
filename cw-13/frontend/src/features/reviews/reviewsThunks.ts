import { createAsyncThunk } from '@reduxjs/toolkit';
import { axiosApi } from '../../axiosApi';
import type {Review, ReviewMutation} from '../../types';
import { fetchOneEstablishment } from '../establishments/establishmentsThunks';

export const fetchReviews = createAsyncThunk<Review[], string>(
    'reviews/fetchByEstablishment',
    async (establishmentId) => {
        const response = await axiosApi.get<Review[]>(`/reviews?establishment=${establishmentId}`);
        return response.data;
    }
);

export const createReview = createAsyncThunk<void, ReviewMutation>(
    'reviews/create',
    async (reviewMutation, { dispatch }) => {
        await axiosApi.post('/reviews', reviewMutation);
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