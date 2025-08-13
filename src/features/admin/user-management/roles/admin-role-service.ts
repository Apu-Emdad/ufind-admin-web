import { Role } from 'src/shared/models/role.model';
import { ResourceURLList } from 'src/utils/resource-url-list';
import BaseService from 'src/shared/services/base-service';

class RoleService extends BaseService<Role> {
  constructor() {
    super(ResourceURLList.userManagement.roles);
  }
}

export const AdminRoleService = new RoleService();
