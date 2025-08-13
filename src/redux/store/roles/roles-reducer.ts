import { Slice, createSlice } from '@reduxjs/toolkit';

export interface RoleState {
  list: unknown[];
  selected: unknown;
}

const initialState: RoleState = {
  list: [],
  selected: null,
};

export const roleSlice: Slice<RoleState> = createSlice({
  name: 'roleSlice',
  initialState,
  reducers: {
    setRoleList(state, action) {
      state.list = action.payload;
    },
    setSelectedRole(state, action) {
      state.selected = action.payload;
    },
  },
});

export const { setRoleList, setSelectedRole } = roleSlice.actions;

export default roleSlice.reducer;
