import type { RootState } from "../../app/store";

export const selectIsAdmin = (state: RootState) => state.users.user?.role === 'admin';
export const selectUser = (state: RootState) => state.users.user;
export const selectRegisterError = (state: RootState) => state.users.registerError;
export const selectLoginError = (state: RootState) => state.users.loginError;