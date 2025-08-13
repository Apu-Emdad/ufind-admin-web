import AdminAPI from 'src/apis/admin-api';

import { Grama, IGrama } from 'src/shared/models/grama.model';

import { APIResponse } from 'src/types/api-response.type';

import { ResourceURLList } from 'src/utils/resource-url-list';

class GramaService {
  private _resourceURL;

  constructor() {
    this._resourceURL = ResourceURLList.settings.grama;
  }

  get() {
    return AdminAPI.get<APIResponse>(this._resourceURL);
  }

  create(payload: IGrama) {
    return AdminAPI.post<APIResponse>(this._resourceURL, payload);
  }

  findOne(id: number) {
    return AdminAPI.get<APIResponse>(`${this._resourceURL}/${id}`);
  }

  update(payload: Grama) {
    return AdminAPI.put<APIResponse>(this._resourceURL, payload);
  }

  updateOne(id: number, payload: Grama) {
    return AdminAPI.put<APIResponse>(`${this._resourceURL}/${id}?id=${id}`, payload);
  }

  delete(id: number) {
    return AdminAPI.delete<APIResponse>(`${this._resourceURL}/${id}`);
  }
}

export const AdminGramaService = new GramaService();
