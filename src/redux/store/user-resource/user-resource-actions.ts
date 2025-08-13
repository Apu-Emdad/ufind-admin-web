import { userResourceService } from 'src/features/admin/user-resource/redux/user-resource-service';
import { setSelectedUser, setUserList } from './user-resource-reducer';
import { CreateResource } from 'src/shared/models/user-resource.model';
import BaseAction from 'src/shared/actions/base-action';

class UserResourceAction extends BaseAction<CreateResource> {
  constructor() {
    super('userResource', userResourceService as any, setUserList, setSelectedUser);
  }
}

const userResourceActions = new UserResourceAction();

export { userResourceActions };
