import { Permission } from 'src/shared/models/permission.model';
import { ResourceURLList } from 'src/utils/resource-url-list';
import BaseService from 'src/shared/services/base-service';

class PermissionTypeService extends BaseService<Permission> {
  constructor() {
    super(ResourceURLList.userManagement.permission_types);
  }
}

const permissionTypeService = new PermissionTypeService();

export { permissionTypeService };
