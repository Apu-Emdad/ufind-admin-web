import { MerchantUser } from 'src/shared/models/merchant-user.model';
import BaseService from 'src/shared/services/base-service';
import { ResourceURLList } from 'src/utils/resource-url-list';

class MerchantUserService extends BaseService<MerchantUser> {
  constructor() {
    super(ResourceURLList.userManagement.merchant_user);
  }
}

export { MerchantUserService };
