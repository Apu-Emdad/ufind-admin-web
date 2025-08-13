/* eslint-disable check-file/filename-naming-convention */

export interface IDistrict {
  name: string;
  geo_province_id: number;
  is_active: boolean;
  translate_code: string;
  longitude: number;
  latitude: number;
}

export interface District extends IDistrict {
  id: number;
}
