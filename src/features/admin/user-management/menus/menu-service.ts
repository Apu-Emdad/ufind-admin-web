import { Menu } from 'src/shared/models/menu.model';
import { ResourceURLList } from 'src/utils/resource-url-list';
import BaseService from 'src/shared/services/base-service';

class MenuService extends BaseService<Menu> {
  constructor() {
    super(ResourceURLList.userManagement.menu);
  }
}

export const AdminMenuService = new MenuService();
