import AdminAPI from 'src/apis/admin-api';
import { APIResponse } from 'src/types/api-response.type';
import { Menu } from 'src/shared/models/menu.model';
import { Active } from 'src/shared/models/base.model';

class BaseService<T> {
  protected _resourceURL;

  constructor(url: string) {
    this._resourceURL = url;
  }

  get() {
    return AdminAPI.get<APIResponse>(this._resourceURL);
  }

  create(data: Menu) {
    return AdminAPI.post<APIResponse>(this._resourceURL, data);
  }

  findOne(id: number) {
    return AdminAPI.get<APIResponse>(`${this._resourceURL}/${id}`);
  }

  update(id: number, data: T) {
    return AdminAPI.put<APIResponse>(`${this._resourceURL}/${id}?id=${id}`, data);
  }

  updateStatus(id: number, payload: Active) {
    const header = { headers: { publish_status: payload.is_active ? 'PUBLISHED' : 'UNPUBLISHED' } };
    return AdminAPI.put<APIResponse>(`${this._resourceURL}/${id}?id=${id}`, payload, header);
  }

  delete(id: number) {
    return AdminAPI.delete<APIResponse>(`${this._resourceURL}/${id}`);
  }
}

export default BaseService;
