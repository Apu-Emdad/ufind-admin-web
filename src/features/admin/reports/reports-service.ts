import AdminAPI from 'src/apis/admin-api';

import { APIResponse } from 'src/types/api-response.type';

import { ResourceURLList } from 'src/utils/resource-url-list';

class ReportsService {
  private _resourceURL;

  constructor() {
    this._resourceURL = ResourceURLList.reports.list;
  }

  get(start_date?: string, end_date?: string, page_number?: number, page_size?: number) {
    const queryParams = [];

    if (start_date && end_date) {
      queryParams.push(`start_date=${start_date}`, `end_date=${end_date}`);
    }

    if (page_number) {
      queryParams.push(`page=${page_number}`);
    }

    if (page_size) {
      queryParams.push(`size=${page_size}`);
    }

    const updatedURL = queryParams.length ? `${this._resourceURL}?${queryParams.join('&')}` : this._resourceURL;

    return AdminAPI.get<APIResponse>(updatedURL);
  }
}

export { ReportsService };
