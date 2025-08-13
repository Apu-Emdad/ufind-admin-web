/* eslint-disable check-file/filename-naming-convention */
import { BaseModel, IBaseModel } from './base.model';

export interface IPageComponent extends IBaseModel {
  name?: string;
  description?: string;
}

export class PageComponent extends BaseModel implements IPageComponent {
  constructor(
    public name?: string,
    public description?: string,
  ) {
    super();
  }
}
