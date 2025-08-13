/* eslint-disable check-file/filename-naming-convention */
import { BaseModel, IBaseModel } from './base.model';

export interface IMerchantUser extends IBaseModel {
  username?: string;
  first_name?: string;
  last_name?: string;
  email?: string;
  image_url?: string;
  password?: string;
  confirm_password?: string;
  code?: string;
  expiry_time?: string;
  refresh_token?: string | null;
  geo_province_id?: number;
  geo_district_id?: number;
  geo_ds_division_id?: number;
  geo_grama_id?: number;
  address?: string;
  user_apply_count?: number;
}

export class MerchantUser extends BaseModel implements IMerchantUser {
  constructor(
    public username?: string,
    public first_name?: string,
    public last_name?: string,
    public email?: string,
    public image_url?: string,
    public password?: string,
    public confirm_password?: string,
    public code?: string,
    public expiry_time?: string,
    public refresh_token?: string | null,
    public geo_province_id?: number,
    public geo_district_id?: number,
    public geo_ds_division_id?: number,
    public geo_grama_id?: number,
    public address?: string,
    public user_apply_count?: number,
  ) {
    super();
  }
}
