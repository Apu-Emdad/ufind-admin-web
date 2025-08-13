import { TreeItem } from '@mui/x-tree-view';
import { Box, Checkbox, FormControlLabel } from '@mui/material';
import { useState } from 'react';
import { RoleMenuItem } from 'src/shared/models/role-permission.model';

type RoleMenuTreeProps = {
  data: RoleMenuItem;
  selected: RoleMenuItem[];
  setSelected: React.Dispatch<React.SetStateAction<RoleMenuItem[]>>;
  selectedIds: number[];
  setSelectedIds: React.Dispatch<React.SetStateAction<number[]>>;
  mapMenu: any;
};

const RoleMenuTree = ({ data, selected, setSelected, selectedIds, setSelectedIds }: RoleMenuTreeProps) => {
  const [_parent, setParent] = useState<RoleMenuItem>({} as RoleMenuItem);

  /* func getChildById returns the all the selected menu id and menu object seperately */
  const getChildById = (node: RoleMenuItem, id: number) => {
    const array = [] as RoleMenuItem[];
    const ids = [] as number[];
    const getAllChild = (nodes: RoleMenuItem) => {
      if (nodes === null) return;
      // Check if the node already exists in the array
      if (!array.includes(nodes)) {
        array.push(nodes);
        ids.push(nodes.id);
      }
      if (Array.isArray(nodes.children)) {
        nodes.children.forEach((node) => {
          getAllChild(node);
        });
      }
    };

    const getNodeById = (nodes: RoleMenuItem, id: number) => {
      if (nodes.id === id) {
        return nodes;
      } else if (Array.isArray(nodes.children)) {
        let result = null;
        nodes.children.forEach((node) => {
          if (!getNodeById(node, id)) {
            result = getNodeById(node, id);
          }
        });
        return result;
      }
      return null;
    };

    const foundNode = getNodeById(node, id);
    if (foundNode) {
      getAllChild(foundNode);
    }

    return { nodes: array, ids: ids };
  };

  const getOnChange = (checked: boolean, nodes: RoleMenuItem) => {
    /* returns the children ids of current node */
    const getChild = getChildById(nodes, nodes.id);
    const allNode = getChild.nodes;
    const ids = getChild.ids;
    const updateSelected = [...selected];

    if (checked) {
      setSelectedIds([...selectedIds, ...ids]);
    } else {
      setSelectedIds((prev) => prev.filter((id) => !ids.includes(id)));
    }

    allNode.forEach((node) => {
      node.permission_type.forEach((permission) => {
        node[permission.key] = checked;
      });

      const index = selected.findIndex((item) => item.id === node.id);
      if (index === -1) {
        updateSelected.push(node);
      } else if (index !== -1) {
        updateSelected[index] = { ...node };
      }
    });

    setSelected(updateSelected);
  };

  const RenderTreeWithCheckboxes = (nodes: RoleMenuItem) => {
    /* func handlePermission is invoked whenever any permission checkbox is changed */
    const handlePermission = (checked: boolean, permissionKey: string) => {
      const permission = { [permissionKey]: checked };
      const selectedNodeIndex = selected.findIndex((item) => item.id === nodes?.id);

      if (selectedNodeIndex === -1) {
        const newData = { ...nodes, ...permission };
        setSelected([...selected, newData]);
      } else {
        const updatedSelected = [...selected];
        updatedSelected[selectedNodeIndex] = {
          ...updatedSelected[selectedNodeIndex],
          ...permission,
        };
        setSelected(updatedSelected);
      }
    };

    return (
      <Box sx={{ display: 'flex' }} key={nodes.id}>
        <FormControlLabel
          control={
            <Checkbox
              sx={{ padding: 0 }}
              checked={selectedIds?.some((item) => item === nodes.id)}
              onChange={(event) => getOnChange(event.currentTarget.checked, nodes)}
            />
          }
          key={nodes.id}
          sx={{
            margin: 0,
            alignSelf: 'baseline',
          }}
          label=""
        />
        <TreeItem
          className="tree-item"
          nodeId={nodes.id.toString()}
          onClick={() => setParent(nodes)}
          label={<>{nodes.name}</>}
          sx={{ flexGrow: 1 }}
        >
          <Box sx={{ paddingLeft: '15px' }}>
            {nodes.permission_type?.map((permission) => (
              <FormControlLabel
                key={`key:${permission.key}`}
                control={
                  <Checkbox
                    checked={
                      // eslint-disable-next-line no-prototype-builtins
                      selected?.find((item) => item.id === nodes.id)?.hasOwnProperty(permission.key)
                        ? (selected.find((item) => item.id === nodes.id)?.[permission.key] as boolean)
                        : (nodes[permission.key] as boolean)
                    }
                    onChange={(event) => handlePermission(event.target.checked, permission.key)}
                  />
                }
                label={permission.name}
              />
            ))}
          </Box>

          {Array.isArray(nodes.children) ? nodes.children.map((node) => RenderTreeWithCheckboxes(node)) : null}
        </TreeItem>
      </Box>
    );
  };

  return RenderTreeWithCheckboxes(data);
};

export default RoleMenuTree;
