import { Slice, createSlice } from '@reduxjs/toolkit';

export interface MenuState {
  list: unknown[];
  selected: unknown;
  tree: unknown[];
}

const initialState: MenuState = {
  list: [],
  selected: null,
  tree: [],
};

export const menuSlice: Slice<MenuState> = createSlice({
  name: 'adminAuth',
  initialState,
  reducers: {
    setMenuList(state, action) {
      state.list = action.payload;
    },
    setSelectedMenu(state, action) {
      state.selected = action.payload;
    },
    setMenuTree(state, action) {
      state.tree = action.payload;
    },
  },
});

export const { setMenuList, setSelectedMenu, setMenuTree } = menuSlice.actions;

export default menuSlice.reducer;
