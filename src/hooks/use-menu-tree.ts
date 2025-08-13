import { Role } from 'src/shared/models/role.model';
import { Menu } from 'src/shared/models/menu.model';

/* tweaking the data starts  */

export const useMenuTree = (input: Menu[]) => {
  const mapMenu = new Map();
  const mapChildrenToParent = new Map();
  const items = input.map((item) => {
    const newItem = { ...item, children: [] };
    mapMenu.set(newItem.id, newItem);
    mapChildrenToParent.set(newItem.id, null);
    return newItem;
  });

  const tree = [];
  for (const item of items) {
    if (mapMenu.has(item.parent_id)) {
      mapMenu.get(item.parent_id).children.push(item);
      mapChildrenToParent.set(item.id, item.parent_id);
    } else {
      tree.push(item);
    }
  }

  return { tree, mapChildrenToParent, mapMenu };
};

export const useRoleMenuTree = (input: Role[]) => {
  if (!input) {
    return { tree: [], mapChildrenToParent: new Map(), mapMenu: new Map() };
  }

  const mapMenu = new Map();
  const mapChildrenToParent = new Map();
  const items: any[] = input.map((item) => {
    const newItem = { ...item, children: [] };
    mapMenu.set(newItem.id, newItem);
    mapChildrenToParent.set(newItem.id, []);
    return newItem;
  });

  const tree = [];
  for (const item of items) {
    if (mapMenu.has(item.parent_id)) {
      mapMenu.get(item.parent_id).children.push(item);
      mapChildrenToParent.get(item.id).push(item.parent_id);
    } else {
      tree.push(item);
    }
  }

  return { tree, mapChildrenToParent, mapMenu };
};

export const useTraversingMenuTree = (input: Menu[]) => {
  const result = [] as Menu[];

  function traverse(menu: Menu | any) {
    const { children, ...rest } = menu; // Destructure the object, excluding the 'children' key
    result.push({ ...rest, children: [] }); // Push the modified object with an empty 'children' array
    if (menu.children.length > 0) {
      menu.children.forEach((child: any) => traverse(child));
    }
  }

  input.forEach((menu) => traverse(menu));

  return result;
};
