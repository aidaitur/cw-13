import type {RootState} from '../../app/store';

export const selectReviews = (state: RootState) => state.reviews.items;
export const selectReviewsFetchLoading = (state: RootState) => state.reviews.fetchLoading;
export const selectReviewCreateLoading = (state: RootState) => state.reviews.createLoading;