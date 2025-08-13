/* eslint-disable check-file/filename-naming-convention */
import { BaseModel, IBaseModel } from './base.model';

export interface IMenu extends IBaseModel {
  name?: string;
  icon?: string;
  end_point?: string;
  router_link?: string;
  parent_id?: number | null;
  position?: number;
  is_menu?: boolean;
  permissions?: string;
  children?: IMenu[];
}

export class Menu extends BaseModel implements IMenu {
  constructor(
    public name?: string,
    public icon?: string,
    public end_point?: string,
    public router_link?: string,
    public parent_id?: number,
    public position?: number,
    public is_menu?: boolean,
    public permissions?: string,
    public children?: IMenu[],
  ) {
    super();
  }
}
export interface UpdateMenu {
  id: number;
  data: IMenu;
}
