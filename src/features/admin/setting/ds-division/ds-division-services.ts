import AdminAPI from 'src/apis/admin-api';

import { District, IDistrict } from 'src/shared/models/district.model';

import { APIResponse } from 'src/types/api-response.type';

import { ResourceURLList } from 'src/utils/resource-url-list';

class DsDivisionService {
  private _resourceURL;

  constructor() {
    this._resourceURL = ResourceURLList.settings.ds_division;
  }

  get() {
    return AdminAPI.get<APIResponse>(this._resourceURL);
  }

  create(payload: IDistrict) {
    return AdminAPI.post<APIResponse>(this._resourceURL, payload);
  }

  findOne(id: number) {
    return AdminAPI.get<APIResponse>(`${this._resourceURL}/${id}`);
  }

  update(payload: District) {
    return AdminAPI.put<APIResponse>(this._resourceURL, payload);
  }

  updateOne(id: number, payload: District) {
    return AdminAPI.put<APIResponse>(`${this._resourceURL}/${id}?id=${id}`, payload);
  }

  delete(id: number) {
    return AdminAPI.delete<APIResponse>(`${this._resourceURL}/${id}`);
  }
}

export const AdminDsDivisionService = new DsDivisionService();
