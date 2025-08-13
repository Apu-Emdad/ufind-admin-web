import { User } from 'src/shared/models/user.model';
import { ResourceURLList } from 'src/utils/resource-url-list';
import BaseService from 'src/shared/services/base-service';

class UserService extends BaseService<User> {
  constructor() {
    super(ResourceURLList.userManagement.admins);
  }
}

export const AdminUserService = new UserService();
