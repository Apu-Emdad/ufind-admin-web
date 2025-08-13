/* eslint-disable check-file/filename-naming-convention */

export interface RoleMenuItem extends PermissionType {
  id: number;
  updated_at: Date | null;
  name: string;
  translate_name: string;
  icon: string;
  end_point: string;
  router_link: string;
  parent_id: number | null;
  position: number;
  is_menu: boolean;
  is_active: boolean;
  is_deleted: boolean;
  permission_type: Permission[];
  children: RoleMenuItem[] | [];
}

export interface Permission {
  key: string;
  name: string;
}

export interface PermissionType {
  can_view?: boolean;
  can_add?: boolean;
  can_edit?: boolean;
  can_delete?: boolean;
  can_change_password?: boolean;
  can_approve?: boolean;
  can_reject?: boolean;
  can_publish?: boolean;
  [key: string]: unknown;
}

export interface AllMenu {
  id: number;
  updated_at: Date | null;
  name: string;
  translate_name: string;
  icon: string;
  end_point: string;
  router_link: string;
  permissions: string;
  parent_id: number | null;
  position: number;
  is_menu: boolean;
  is_active: boolean;
  is_deleted: boolean;
  [key: string]: unknown;
}
