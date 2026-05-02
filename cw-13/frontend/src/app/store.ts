import { configureStore } from '@reduxjs/toolkit';
import { usersReducer } from '../features/users/usersSlice';
import { establishmentsReducer } from '../features/establishments/establishmentsSlice';
import { reviewsReducer } from '../features/reviews/reviewsSlice';

export const store = configureStore({
    reducer: {
        users: usersReducer,
        establishments: establishmentsReducer,
        reviews: reviewsReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;