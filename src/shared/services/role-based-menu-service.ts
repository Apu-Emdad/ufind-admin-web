import { AppStore, RootState } from 'src/redux';
import { RoleMenu } from '../models/role.model';

class RoleBasedMenuService {
  private _leastMenuNum: number;
  private _appStore: RootState;
  private _menuList: RoleMenu[];

  constructor() {
    this._appStore = AppStore.getState() as RootState;
    this._menuList = this._appStore.commonMenus.tree as RoleMenu[];
    this._leastMenuNum = Number(process.env.LEAST_HEADER_MENU_NUM);
  }

  public getFilteredMenuList() {
    return (this._menuList as RoleMenu[])?.filter((menu: RoleMenu) => menu.is_menu === true);
  }

  public getPrimaryMenuList() {
    return this.getFilteredMenuList().slice(0, this._leastMenuNum);
  }

  public getExtendedMenuList() {
    return this.getFilteredMenuList().length > this._leastMenuNum
      ? this.getFilteredMenuList().slice(this._leastMenuNum)
      : [];
  }
}

export default RoleBasedMenuService;
