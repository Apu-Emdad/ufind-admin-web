import { commonMenuService } from 'src/features/admin/common-menu/common-menu-service';
import { setCommonMenuList } from './common-menu-reducer';
import BaseAction from 'src/shared/actions/base-action';
import { Menu } from 'src/shared/models/menu.model';

class CommonMenuAction extends BaseAction<Menu> {
  constructor() {
    super('commonMenu', commonMenuService as any, setCommonMenuList);
  }
}

const commonMenuActions = new CommonMenuAction();

export { commonMenuActions };
