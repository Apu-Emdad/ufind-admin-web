/* eslint-disable check-file/filename-naming-convention */

export interface IActive {
  is_active: boolean;
}
export class Active implements IActive {
  constructor(public is_active: boolean) {}
}

export interface IBaseModel {
  id?: number;
  lang_key?: string;
  is_active?: boolean;
  is_deleted?: boolean;
  updated_at?: string;
  created_at?: number;
  created_by?: number;
}

export class BaseModel implements IBaseModel {
  constructor(
    public id?: number,
    public lang_key?: string,
    public is_active?: boolean,
    public is_deleted?: boolean,
    public updated_at?: string,
    public created_at?: number,
    public created_by?: number,
  ) {}
}
