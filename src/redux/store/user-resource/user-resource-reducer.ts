import { Slice, createSlice } from '@reduxjs/toolkit';

export interface UserResourceState {
  list: unknown[];
  selected: unknown;
}

const initialState: UserResourceState = {
  list: [],
  selected: null,
};

export const roleSlice: Slice<UserResourceState> = createSlice({
  name: 'userResourceSlice',
  initialState,
  reducers: {
    setUserList(state, action) {
      state.list = action.payload;
    },
    setSelectedUser(state, action) {
      state.selected = action.payload;
    },
  },
});

export const { setUserList, setSelectedUser } = roleSlice.actions;

export default roleSlice.reducer;
