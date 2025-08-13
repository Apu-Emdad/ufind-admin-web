/* eslint-disable check-file/filename-naming-convention */

export interface IGrama {
  name: string;
  geo_province_id: number;
  geo_district_id: number;
  geo_ds_division_id: number;
  is_active: boolean;
  translate_code: string;
  longitude: number;
  latitude: number;
}

export interface Grama extends IGrama {
  id: number;
}
