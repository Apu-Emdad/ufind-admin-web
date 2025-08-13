import { Box } from '@mui/material';
import { TreeItem, TreeView } from '@mui/x-tree-view';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch } from 'src/redux';
import { RootState } from 'src/redux';
import { useEffect } from 'react';
import { Menu } from 'src/shared/models/menu.model';
import { useMenuTree } from 'src/hooks/use-menu-tree';
import { menuActions } from 'src/redux/store/menu/menu-actions';
import { useAccess } from 'src/layouts/acl';
import { ActionLinks } from 'src/components/action-links';

type MenuTreeProps = {
  data: Menu;
};

const MenuTrees = () => {
  const dispatch = useDispatch<AppDispatch>();
  const menuList = useSelector((state: RootState) => state.menus);
  const createMenuTree = useMenuTree(menuList.list as Menu[]);
  const data = createMenuTree.tree;
  const { acl } = useAccess();

  useEffect(() => {
    dispatch(menuActions.getList());
  }, [dispatch]);

  const handleDelete = async (id: number) => {
    await dispatch(menuActions.delete(id));
  };

  const handlePublish = async (id: number, item: Menu) => {
    const updatedItem = { is_active: !item.is_active };
    await dispatch(menuActions.updateStatus(id, updatedItem));
  };

  const MenuTree = ({ data }: MenuTreeProps) => {
    const RenderTreeWithCheckboxes = (nodes: Menu) => {
      return (
        <Box key={nodes?.id} sx={{ display: 'flex' }}>
          <TreeItem
            className="tree-item"
            nodeId={nodes?.id?.toString() as string}
            label={<>{nodes?.name}</>}
            sx={{ paddingTop: '6px' }}
          >
            {Array.isArray(nodes.children)
              ? nodes.children.map((node) => RenderTreeWithCheckboxes(node as Menu))
              : null}
          </TreeItem>
          <ActionLinks item={nodes} permission={acl} handleDelete={handleDelete} handlePublish={handlePublish} />
        </Box>
      );
    };

    return RenderTreeWithCheckboxes(data);
  };

  return (
    <Box>
      <Box sx={{ backgroundColor: '#fafafa' }}>
        {/*++++ Menu List starts ++++*/}
        <TreeView
          className="TreeView"
          defaultExpandIcon={<ChevronRightIcon sx={{ fontSize: '1.5rem !important' }} />}
          defaultCollapseIcon={<ExpandMoreIcon sx={{ fontSize: '1.5rem !important' }} />}
        >
          {data.map((value) => (
            <MenuTree data={value as Menu} key={value.id} />
          ))}
        </TreeView>
        {/*---- Menu List ends ----*/}
      </Box>
    </Box>
  );
};

export default MenuTrees;
