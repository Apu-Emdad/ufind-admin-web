import { Box, Button, Stack } from '@mui/material';
import { TreeItem } from '@mui/x-tree-view';
import React from 'react';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { setCommonMenuSidebarSelectedMenu } from 'src/redux/store/common-menu/common-menu-reducer';

import { RoleMenu } from 'src/shared/models/role.model';

type SidebarMenuTreeProps = {
  data: RoleMenu;
  expanded: string[];
  setExpanded: React.Dispatch<React.SetStateAction<string[]>>;
  childrenToParent?: Map<number, number>;
};
const SidebarMenuTree = ({ data, expanded, setExpanded, childrenToParent }: SidebarMenuTreeProps) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleRoute = (event: React.MouseEvent<HTMLButtonElement, MouseEvent>, menu: RoleMenu) => {
    event?.stopPropagation();

    dispatch(setCommonMenuSidebarSelectedMenu(menu));
    navigate(`${menu?.router_link}`);
  };

  const handleExpandedTreeItems = (id: number) => {
    if (expanded.includes(id.toString())) {
      setExpanded((prev) => prev.filter((item) => item !== id.toString()));
      return;
    }

    const updateExpanded = (id: number) => {
      setExpanded([]);

      const parent = childrenToParent?.get(id);
      if (parent !== null) {
        updateExpanded(parent as number);
      }
      setExpanded((prev) => [...prev, id.toString()]);
    };

    updateExpanded(id);
  };

  const RenderTree = (nodes: RoleMenu) => {
    return (
      <Box
        key={nodes?.id}
        sx={{
          display: 'flex',
        }}
      >
        <TreeItem
          className="tree-item"
          nodeId={nodes?.id?.toString()}
          label={
            <Stack>
              <Button
                onClick={($event: React.MouseEvent<HTMLButtonElement, MouseEvent>) =>
                  handleRoute($event as React.MouseEvent<HTMLButtonElement, MouseEvent>, nodes)
                }
              >
                <Link to={'#'} style={{ textDecoration: 'none', color: '#fff' }}>
                  {nodes?.name}
                </Link>
              </Button>
            </Stack>
          }
          sx={{
            paddingTop: '6px',
            width: '100%',
          }}
          onClick={() => handleExpandedTreeItems(nodes?.id)}
        >
          {Array.isArray(nodes.children) ? nodes.children.map((node) => RenderTree(node)) : null}
        </TreeItem>
      </Box>
    );
  };
  return RenderTree(data);
};

export default SidebarMenuTree;
