import AdminAPI from 'src/apis/admin-api';

import { APIResponse } from 'src/types/api-response.type';
import { ResourceURLList } from 'src/utils/resource-url-list';

export class I18nLocaleOptionService {
  private _resourceURL = ResourceURLList.settings.locale_option;

  get() {
    return AdminAPI.get<APIResponse>(`${this._resourceURL}`, {
      headers: {
        'accept-language': 'en',
      },
    });
  }

  findOne(id: any) {
    return AdminAPI.get<APIResponse>(`${this._resourceURL}/${id}`, {
      headers: {
        'accept-language': 'en',
      },
    });
  }

  create(data: any, lang_key = 'en') {
    const modifiedData = {
      ...data,
      is_active: true,
    };
    return AdminAPI.post<APIResponse>(`${this._resourceURL}`, modifiedData, {
      headers: {
        'accept-language': lang_key,
      },
    });
  }

  update(payload: any, id: number) {
    return AdminAPI.put<APIResponse>(`${this._resourceURL}/${id}`, payload);
  }
}
