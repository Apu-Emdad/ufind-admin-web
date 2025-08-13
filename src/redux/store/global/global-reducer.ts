import { createSlice } from '@reduxjs/toolkit';

export interface GlobalState {
  loading: boolean;
  error: {
    dialogOpened: boolean;
    message: any;
  };
  snackbar: {
    snackbarOpened: boolean;
    message: any;
  };
}

const initialState: GlobalState = {
  loading: false,
  error: {
    dialogOpened: false,
    message: null,
  },
  snackbar: {
    snackbarOpened: false,
    message: null,
  },
};

export const globalStateSlice = createSlice({
  name: 'globalState',
  initialState,
  reducers: {
    loadingStarted: (state) => {
      state.loading = true;
    },
    loadingFinished: (state) => {
      state.loading = false;
    },
    setErrorMessage: (state, action) => {
      state.error.dialogOpened = true;
      state.error.message = action.payload;
    },
    closeErrorDialog: (state) => {
      state.error.dialogOpened = false;
    },
    setSnackbarMessage: (state, action) => {
      state.snackbar.snackbarOpened = true;
      state.snackbar.message = action.payload;
    },
    closeSnackbarMessage: (state) => {
      state.snackbar.snackbarOpened = false;
    },
  },
});

export const {
  loadingStarted,
  loadingFinished,
  setErrorMessage,
  closeErrorDialog,
  setSnackbarMessage,
  closeSnackbarMessage,
} = globalStateSlice.actions;

export default globalStateSlice.reducer;
