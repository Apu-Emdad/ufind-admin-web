import AdminAPI from 'src/apis/admin-api';

import { APIResponse } from 'src/types/api-response.type';
import { ResourceURLList } from 'src/utils/resource-url-list';

export class I18nLocaleService {
  private _resourceURL = ResourceURLList.settings.i18n_locale;

  get(lang = 'en') {
    return AdminAPI.get<APIResponse>(`${this._resourceURL}`, {
      headers: {
        'accept-language': lang,
      },
    });
  }

  findOne(id: any, lang = 'en') {
    return AdminAPI.get<APIResponse>(`${this._resourceURL}/${id}`, {
      headers: {
        'accept-language': lang,
      },
    });
  }

  create(data: any) {
    const modifiedData = {
      ...data,
      is_active: true,
    };
    return AdminAPI.post<APIResponse>(`${this._resourceURL}`, modifiedData);
  }

  update(payload: any, id: number) {
    return AdminAPI.put<APIResponse>(`${this._resourceURL}/${id}`, payload);
  }
}
