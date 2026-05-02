import type {RootState} from '../../app/store';

export const selectEstablishments = (state: RootState) => state.establishments.items;
export const selectEstablishment = (state: RootState) => state.establishments.oneEstablishment;
export const selectFetchLoading = (state: RootState) => state.establishments.fetchLoading;
export const selectSingleLoading = (state: RootState) => state.establishments.singleLoading;
export const selectCreateLoading = (state: RootState) => state.establishments.createLoading;