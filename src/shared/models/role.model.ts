/* eslint-disable check-file/filename-naming-convention */
import { BaseModel, IBaseModel } from './base.model';

export interface IRole extends IBaseModel {
  name?: string;
  menus?: string;
}

export class Role extends BaseModel implements IRole {
  constructor(
    public name?: string,
    public menus?: string,
  ) {
    super();
  }
}

export interface RoleMenu {
  id: number;
  end_point: string;
  router_link: string;
  parent_id: number;
  name: string;
  translate_name: string;
  icon: string;
  is_menu: boolean;
  position: number;
  can_view: boolean;
  can_add: boolean;
  can_edit: boolean;
  can_delete: boolean;
  can_change_password: boolean;
  can_approve: boolean;
  can_reject: boolean;
  can_publish: boolean;
  permissions: Permission[];
  children: RoleMenu[];
  [key: string]: unknown;
}

interface Permission {
  key: string;
  name: string;
}
