import { AdminMenuService } from 'src/features/admin/user-management/menus';
import { Menu } from 'src/shared/models/menu.model';
import { setMenuList, setSelectedMenu } from './menu-reducer';
import BaseAction from 'src/shared/actions/base-action';

class MenuAction extends BaseAction<Menu> {
  constructor() {
    super('menu', AdminMenuService, setMenuList, setSelectedMenu);
  }
}

const menuActions = new MenuAction();

export { menuActions };
