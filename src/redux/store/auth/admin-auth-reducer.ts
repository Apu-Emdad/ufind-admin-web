import { Slice, createSlice } from '@reduxjs/toolkit';

export interface AdminAuthState {
  token: string | null;
  refresh_token: string | null;
  expires_in: number | null;
  user: NonNullable<unknown> | null;
}

const initialState: AdminAuthState = {
  token: null,
  refresh_token: null,
  expires_in: null,
  user: null,
};

export const adminAuthSlice: Slice<AdminAuthState> = createSlice({
  name: 'adminAuth',
  initialState,
  reducers: {
    setAuthData(state, action) {
      state.token = action.payload.token;
      state.refresh_token = action.payload.refresh_token;
      state.expires_in = action.payload.expires_in;
      state.user = action.payload.admin;
    },
    removeAuthData(state) {
      state.token = '';
      state.refresh_token = '';
    },
  },
});

export const { setAuthData, removeAuthData } = adminAuthSlice.actions;

export default adminAuthSlice.reducer;
