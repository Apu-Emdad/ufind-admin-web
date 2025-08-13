import { setPermissionType, setPermissionTypeList } from './permission-type-reducer';
import { IPermission } from 'src/shared/models/permission.model';
import { permissionTypeService } from 'src/features/admin/user-management/permission-types/permission-type-service';
import BaseAction from 'src/shared/actions/base-action';

class PermissionTypeAction extends BaseAction<IPermission> {
  constructor() {
    super('permission', permissionTypeService, setPermissionTypeList, setPermissionType);
  }
}

const permissionTypeActions = new PermissionTypeAction();

export { permissionTypeActions };
