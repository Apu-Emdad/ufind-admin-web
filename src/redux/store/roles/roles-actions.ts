import { setRoleList, setSelectedRole } from './roles-reducer';
import { IRole } from 'src/shared/models/role.model';
import { AdminRoleService } from 'src/features/admin/user-management/roles/admin-role-service';
import BaseAction from 'src/shared/actions/base-action';

class RolesAction extends BaseAction<IRole> {
  constructor() {
    super('role', AdminRoleService, setRoleList, setSelectedRole);
  }
}
const roleActions = new RolesAction();

export { roleActions };
