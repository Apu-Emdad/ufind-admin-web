import AdminAPI from 'src/apis/admin-api';
import { APIResponse } from 'src/types/api-response.type';
import { CreateResource } from 'src/shared/models/user-resource.model';

class UserResourceService {
  private _resourceURL = 'users/';

  get() {
    return AdminAPI.get<APIResponse>(this._resourceURL);
  }

  create(createUserResource: CreateResource) {
    return AdminAPI.post<APIResponse>(this._resourceURL, createUserResource);
  }

  findOne(login: any) {
    return AdminAPI.get<APIResponse>(`${this._resourceURL}${login}`);
  }

  update(updateUserResource: CreateResource) {
    return AdminAPI.put<APIResponse>(`${this._resourceURL}`, updateUserResource);
  }

  delete(userId: number) {
    return AdminAPI.delete<APIResponse>(`${this._resourceURL}${userId}`);
  }
}

const userResourceService = new UserResourceService();

export { userResourceService };
