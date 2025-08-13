import AdminAPI from 'src/apis/admin-api';

import { Province, IProvince } from 'src/shared/models/province.model';

import { APIResponse } from 'src/types/api-response.type';

import { ResourceURLList } from 'src/utils/resource-url-list';

class ProvinceService {
  private _resourceURL;

  constructor() {
    this._resourceURL = ResourceURLList.settings.province;
  }

  get() {
    return AdminAPI.get<APIResponse>(this._resourceURL);
  }

  create(payload: IProvince) {
    return AdminAPI.post<APIResponse>(this._resourceURL, payload);
  }

  findOne(id: number) {
    return AdminAPI.get<APIResponse>(`${this._resourceURL}/${id}`);
  }

  update(payload: Province) {
    return AdminAPI.put<APIResponse>(this._resourceURL, payload);
  }

  updateOne(id: number, payload: Province) {
    return AdminAPI.put<APIResponse>(`${this._resourceURL}/${id}?id=${id}`, payload);
  }

  delete(id: number) {
    return AdminAPI.delete<APIResponse>(`${this._resourceURL}/${id}`);
  }
}

export const AdminProvinceService = new ProvinceService();
