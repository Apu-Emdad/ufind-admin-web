import { Slice, createSlice } from '@reduxjs/toolkit';

export interface PermissionTypeState {
  list: unknown[];
  selected: unknown;
}

const initialState: PermissionTypeState = {
  list: [],
  selected: null,
};

export const menuSlice: Slice<PermissionTypeState> = createSlice({
  name: 'permissionType',
  initialState,
  reducers: {
    setList(state, action) {
      state.list = action.payload;
    },
    setSelected(state, action) {
      state.selected = action.payload;
    },
  },
});

export const { setList: setPermissionTypeList, setSelected: setPermissionType } = menuSlice.actions;

export default menuSlice.reducer;
