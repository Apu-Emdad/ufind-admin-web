import AdminAPI from 'src/apis/admin-api';
import { APIResponse } from 'src/types/api-response.type';

class CommonService {
  province() {
    return AdminAPI.get<APIResponse>('common/geo-province');
  }

  district(geo_province_id: number) {
    return AdminAPI.get<APIResponse>(`common/geo-district?geo_province_id=${geo_province_id}`);
  }

  dsdivision(geo_province_id: number, geo_district_id: number) {
    return AdminAPI.get<APIResponse>(
      `common/geo-ds-division?geo_district_id=${geo_district_id}&geo_province_id=${geo_province_id}`,
    );
  }
}

export const AdminCommonService = new CommonService();
