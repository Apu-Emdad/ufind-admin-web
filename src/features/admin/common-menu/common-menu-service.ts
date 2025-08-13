import AdminAPI from 'src/apis/admin-api';
import { APIResponse } from 'src/types/api-response.type';

class CommonMenuService {
  private _resourceURL = 'common/menu';

  get() {
    return AdminAPI.get<APIResponse>(`${this._resourceURL}`);
  }
}

const commonMenuService = new CommonMenuService();

export { commonMenuService };
