/* eslint-disable check-file/filename-naming-convention */

export interface IProvince {
  name: string;
  is_active: boolean;
  translate_code: string;
  longitude: number;
  latitude: number;
}

export interface Province extends IProvince {
  id: number;
}
