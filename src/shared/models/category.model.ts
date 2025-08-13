/* eslint-disable prettier/prettier */
/* eslint-disable check-file/filename-naming-convention */
import { BaseModel, IBaseModel } from './base.model';

export interface ICategory extends IBaseModel {
  name?: string;
  description?: string;
}

export class Category extends BaseModel implements ICategory {
  constructor(
    public name?: string,
    public description?: string,
  ) {
    super();
  }
}
