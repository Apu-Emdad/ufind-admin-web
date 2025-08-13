/* eslint-disable check-file/filename-naming-convention */
import { BaseModel, IBaseModel } from './base.model';

export interface IPermission extends IBaseModel {
  name?: string;
  key?: string;
}

export class Permission extends BaseModel implements IPermission {
  constructor(
    public name?: string,
    public key?: string,
  ) {
    super();
  }
}
