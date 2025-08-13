import { Box } from '@mui/material';
import { TreeView } from '@mui/x-tree-view';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import SidebarMenuTree from '../sidebar-menu-tree/sidebar-menu-tree';
import { useState } from 'react';
import { RoleMenu } from 'src/shared/models/role.model';

type SidebarMenuTreeProps = {
  nestedMenu?: RoleMenu;
  childrenToParent?: Map<number, number>;
};
const SidebarMenuTrees = ({ nestedMenu, childrenToParent }: SidebarMenuTreeProps) => {
  const [expanded, setExpanded] = useState<string[]>([] as string[]);
  return (
    <Box>
      {/*++++ Parent Menu tree starts ++++*/}
      <TreeView
        className="TreeView"
        defaultExpandIcon={<ChevronRightIcon sx={{ fontSize: '1.5rem !important', color: '#fff' }} />}
        defaultCollapseIcon={<ExpandMoreIcon sx={{ fontSize: '1.5rem !important', color: '#fff' }} />}
        expanded={expanded}
      >
        {nestedMenu?.children?.map(
          (child) =>
            child.can_view === true && (
              <SidebarMenuTree
                data={child}
                key={child.id}
                expanded={expanded}
                setExpanded={setExpanded}
                childrenToParent={childrenToParent}
              />
            ),
        )}
      </TreeView>
      {/*---- Parent Menu Tree ends ----*/}
    </Box>
  );
};

export default SidebarMenuTrees;
