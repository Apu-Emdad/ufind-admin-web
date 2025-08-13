/* eslint-disable @typescript-eslint/no-non-null-assertion */
import { menu } from './data';

export interface MenuItemObject {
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
  children: MenuItemObject[];
  [key: string]: unknown;
}

interface Permission {
  key: string;
  name: string;
}

/* tweaking the data starts  */

const createMenuTree = (input: any) => {
  const mapMenu = new Map();
  const mapChildrenToParent = new Map();
  input.forEach((item: any) => {
    mapMenu.set(item.id, item);
    mapChildrenToParent.set(item.id, []);
  });

  const tree = [];
  for (const item of input) {
    if (mapMenu.has(item.parent_id)) {
      mapMenu.get(item.parent_id).children.push(mapMenu.get(item.id));
      mapChildrenToParent.get(item.id).push(item.parent_id);
    } else {
      tree.push(mapMenu.get(item.id));
    }
  }

  return { tree, mapChildrenToParent, mapMenu };
};

export const TreeMenu = createMenuTree(menu as MenuItemObject[]);

/* tweaking the data ends  */
