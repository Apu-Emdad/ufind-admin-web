/* eslint-disable check-file/filename-naming-convention */
import { BaseModel, IBaseModel } from './base.model';

export interface IUser extends IBaseModel {
  username?: string;
  first_name?: string;
  last_name?: string;
  email?: string;
  password?: string;
  imageUrl?: string;
  role_id?: number;
  role_name?: string;
  image_url?: string;
}

export class User extends BaseModel implements IUser {
  constructor(
    public username?: string,
    public first_name?: string,
    public last_name?: string,
    public email?: string,
    public password?: string,
    public imageUrl?: string,
    public role_id?: number,
    public role_name?: string,
    public image_url?: string,
  ) {
    super();
  }
}
