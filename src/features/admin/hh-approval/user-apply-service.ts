import AdminAPI from 'src/apis/admin-api';

import { APIResponse } from 'src/types/api-response.type';
import { ResourceURLList } from 'src/utils/resource-url-list';

export class UserApplyService implements IUserApplyService {
  private _resourceURL = ResourceURLList.userManagement.user_apply;

  get(merchant_user: number, lang = 'en') {
    return AdminAPI.get<APIResponse>(`${this._resourceURL}?merchant_user_id=${merchant_user}`, {
      headers: {
        'accept-language': lang,
      },
    });
  }

  getByHHHead(merchant_user: number, lang = 'en') {
    return AdminAPI.get<APIResponse>(`${this._resourceURL}hh_head?merchant_user_id=${merchant_user}`, {
      headers: {
        'accept-language': lang,
      },
    });
  }

  findByHHMerchant(hh_number: string, merchant_user: number, lang = 'en') {
    return AdminAPI.get<APIResponse>(`${this._resourceURL}?merchant_user_id=${merchant_user}&hh_number=${hh_number}`, {
      headers: {
        'accept-language': lang,
      },
    });
  }

  findOne(id: any, lang = 'en') {
    return AdminAPI.get<APIResponse>(`${this._resourceURL}${id}`, {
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

  image(id: string) {
    return AdminAPI.get<APIResponse>(`${this._resourceURL}image/${id}`, {
      responseType: 'blob',
    });
  }
}
