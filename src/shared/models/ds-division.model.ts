/* eslint-disable check-file/filename-naming-convention */

export interface IDsDivision {
  name: string;
  geo_province_id: number;
  geo_district_id: number;
  is_active: boolean;
  translate_code: string;
  longitude: number;
  latitude: number;
}

export interface DsDivision extends IDsDivision {
  id: number;
}
