import { Slice, createSlice } from '@reduxjs/toolkit';
import { RoleMenu } from 'src/shared/models/role.model';

export interface CommonMenuState {
  list: any[];
  tree: unknown[];
  navbarSelectedMenu: RoleMenu | null;
  sidebarSelectedMenu: RoleMenu | null;
}

const initialState: CommonMenuState = {
  list: [],
  tree: [],
  navbarSelectedMenu: null,
  sidebarSelectedMenu: null,
};

export const commonMenuSlice: Slice<CommonMenuState> = createSlice({
  name: 'adminAuth',
  initialState,
  reducers: {
    setCommonMenuList(state, action) {
      state.list = action.payload;
    },
    setCommonMenuTree(state, action) {
      state.tree = action.payload;
    },
    setCommonMenuNavbarSelectedMenu(state, action) {
      state.navbarSelectedMenu = action.payload;
    },
    setCommonMenuSidebarSelectedMenu(state, action) {
      state.sidebarSelectedMenu = action.payload;
    },
  },
});

export const {
  setCommonMenuList,
  setCommonMenuTree,
  setCommonMenuSidebarSelectedMenu,
  setCommonMenuNavbarSelectedMenu,
} = commonMenuSlice.actions;

export default commonMenuSlice.reducer;
