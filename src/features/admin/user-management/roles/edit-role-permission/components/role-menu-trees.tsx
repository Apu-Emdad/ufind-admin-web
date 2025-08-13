import { Box, Paper } from '@mui/material';
import { TreeView } from '@mui/x-tree-view';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import RoleMenuTree from './role-menu-tree';
/* ++++ Redux Imports ++++ */
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from 'src/redux';
/* ---- Redux Imports ---- */
import { useEffect } from 'react';
import { useRoleMenuTree } from 'src/hooks/use-menu-tree';

import { Role } from 'src/shared/models/role.model';
import { menuActions } from 'src/redux/store/menu/menu-actions';
import { RoleMenuItem } from 'src/shared/models/role-permission.model';
import Loader from 'src/components/loader/loader';

type RoleMenuTreesProp = {
  selected: RoleMenuItem[];
  setSelected: React.Dispatch<React.SetStateAction<RoleMenuItem[]>>;
  selectedIds: number[];
  setSelectedIds: React.Dispatch<React.SetStateAction<number[]>>;
  roleMenus: RoleMenuItem[];
  mergedMenus: RoleMenuItem[] | any;
};

const RoleMenuTrees = ({
  selected,
  setSelected,
  selectedIds,
  setSelectedIds,

  mergedMenus,
}: RoleMenuTreesProp) => {
  const dispatch = useDispatch<AppDispatch>();
  const loading = useSelector((state: RootState) => state.global.loading);

  useEffect(() => {
    dispatch(menuActions.getList());
  }, [dispatch]);

  const createRoleMenuTree = useRoleMenuTree(mergedMenus as unknown as Role[]);
  const tree = createRoleMenuTree.tree;
  const mapMenu = createRoleMenuTree.mapMenu;

  if (loading || !(mergedMenus?.length > 0)) {
    return <Loader />;
  }

  return (
    <Box sx={{ backgroundColor: '#fafafa', p: 2 }}>
      <Box sx={{ p: 1 }} component={Paper}>
        {/*++++ Menu List starts ++++*/}
        <TreeView
          className="TreeView"
          defaultExpandIcon={<ChevronRightIcon sx={{ fontSize: '1.5rem !important' }} />}
          defaultCollapseIcon={<ExpandMoreIcon sx={{ fontSize: '1.5rem !important' }} />}
          // defaultExpanded={[...allMenus.map((menu) => menu.id.toString())]}
        >
          {tree?.map((data) => (
            <Box key={data.id}>
              <RoleMenuTree
                data={data as unknown as RoleMenuItem}
                selected={selected}
                setSelected={setSelected}
                selectedIds={selectedIds}
                setSelectedIds={setSelectedIds}
                mapMenu={mapMenu}
              />
            </Box>
          ))}
        </TreeView>
        {/*---- Menu List ends ----*/}
      </Box>
    </Box>
  );
};

export default RoleMenuTrees;
