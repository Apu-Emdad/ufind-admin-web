import AdminAPI from 'src/apis/admin-api';
import { APIResponse } from 'src/types/api-response.type';

class LanguageService {
  private _resourceURL = 'languages/';

  get() {
    return AdminAPI.get<APIResponse>(`${this._resourceURL}`);
  }

  getAll() {
    return AdminAPI.get<APIResponse>(`${this._resourceURL}all`);
  }

  geti18n() {
    return AdminAPI.get<APIResponse>(`${this._resourceURL}i18n-locale`);
  }
}

const languageService = new LanguageService();

export { languageService };
