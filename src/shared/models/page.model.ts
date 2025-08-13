/* eslint-disable check-file/filename-naming-convention */
import { BaseModel, IBaseModel } from './base.model';
export interface IPage extends IBaseModel {
  name?: string;
  sub_title?: string;
  page_category_id?: number;
  description?: string;
}

export class Page extends BaseModel implements IPage {
  constructor(
    public name?: string,
    public sub_title?: string,
    public page_category_id?: number,
    public description?: string,
  ) {
    super();
  }
}
