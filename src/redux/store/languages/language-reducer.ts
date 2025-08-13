import { Slice, createSlice } from '@reduxjs/toolkit';

export interface AdminAuthState {
  list: any[];
  i18nLocale: any[];
}

const initialState: AdminAuthState = {
  list: [],
  i18nLocale: [],
};

export const languagesSlice: Slice<AdminAuthState> = createSlice({
  name: 'languages',
  initialState,
  reducers: {
    setList(state, action) {
      state.list = action.payload;
    },
    setI18nLocaleList(state, action) {
      state.i18nLocale = action.payload;
    },
  },
});

export const { setList: setLanguageList, setI18nLocaleList } = languagesSlice.actions;

export default languagesSlice.reducer;
