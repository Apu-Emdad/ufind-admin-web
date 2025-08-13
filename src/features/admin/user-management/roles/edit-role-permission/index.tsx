/* eslint-disable @typescript-eslint/no-unused-vars */
import { useEffect } from 'react';
import { Box, Button, Grid } from '@mui/material';
import { AddCircle } from '@mui/icons-material';
import { RoleMenuTrees } from './components';
import { AdminTitle, AdminTitleContainer } from 'src/components/admin-title-box';
import { useState } from 'react';
import { PermissionType, RoleMenuItem, Permission } from 'src/shared/models/role-permission.model';
import { useNavigate, useParams } from 'react-router-dom';
/* ++++ Redux Imports ++++ */
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from 'src/redux';
import { Role } from 'src/shared/models/role.model';
import { commonMenuActions } from 'src/redux/store/common-menu/common-menu-actions';
import { ResourceURLList } from 'src/utils/resource-url-list';
import { AllMenu } from 'src/shared/models/role-permission.model';
import { roleActions } from 'src/redux/store/roles/roles-actions';

/* ---- Redux Imports ---- */

const EditRolePermission = () => {
  const { id } = useParams();
  const [selected, setSelected] = useState<RoleMenuItem[]>([] as RoleMenuItem[]);
  const [selectedIds, setSelectedIds] = useState<number[]>([] as number[]);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const role = useSelector((state: RootState) => state.roles.list as Role[]).find(
    (role) => role.id === Number(id),
  ) as Role;
  const roleMenus = role && role.menus ? JSON.parse(role.menus) : [];
  const allMenus = useSelector((state: RootState) => state.menus.list) as AllMenu[];

  useEffect(() => {
    const updatedIdsSet = new Set(selectedIds);
    roleMenus.forEach((nodes: RoleMenuItem) => {
      const isSameEndPoint = allMenus.find((menu) => menu.id === nodes.id)?.end_point === nodes.end_point;
      isSameEndPoint &&
        nodes?.permission_type?.some((permission) => {
          if (nodes[permission.key] === true) {
            if (!updatedIdsSet.has(nodes.id)) {
              updatedIdsSet.add(nodes.id);
              nodes.parent_id && updatedIdsSet.add(nodes.parent_id);
            }
            return true;
          }
          return false;
        });
    });
    const updatedIds = [...updatedIdsSet];

    setSelectedIds(updatedIds);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /*++++ merging roleMenus + allMenus starts +++++*/
  const mergedMenus = allMenus?.map((menu): RoleMenuItem => {
    const matchingMenu = roleMenus.find(
      (roleMenu: RoleMenuItem) => roleMenu.id === menu.id && roleMenu.end_point === menu.end_point,
    );
    const permissions = JSON.parse(menu.permissions || '[]') as Permission[];
    const permissionType = {} as PermissionType;
    if (matchingMenu) {
      permissions?.forEach((permission) => {
        const { key } = permission;
        permissionType[key] = matchingMenu[key] || false;
      });
      const { permissions: _, ...rest } = {
        ...menu,
        permission_type: permissions,
        ...permissionType,
      };
      return { ...rest, children: matchingMenu?.children || [] };
    } else {
      permissions?.forEach((permission) => {
        const { key } = permission;
        permissionType[key] = false;
      });
      const { permissions: _, ...rest } = {
        ...menu,
        permission_type: permissions,
        ...permissionType,
      };
      return { ...rest, children: [] };
    }
  });

  /*---- merging roleMenus + allMenus ends ----*/

  const handleCreatePayload = async () => {
    let updatedMenus = [...mergedMenus];
    selected.forEach((selectedItem) => {
      const existingItemIndex = updatedMenus.findIndex((menu) => menu.id === selectedItem.id);

      if (existingItemIndex !== -1) {
        updatedMenus[existingItemIndex] = selectedItem;
      } else {
        updatedMenus.push(selectedItem);
      }
    });

    updatedMenus = updatedMenus.filter((updatedMenu) => {
      const permissionType = updatedMenu?.permission_type;
      if (!permissionType || permissionType.length === 0) {
        return true;
      }
      const isAllPermissionFalse = permissionType.every((permission: any) => updatedMenu[permission.key] === false);
      return !isAllPermissionFalse;
    });

    const payload = {
      id: Number(id),
      name: role.name,
      is_active: true,
      is_deleted: false,
      menus: JSON.stringify(updatedMenus),
    };

    const updateRole = await dispatch(roleActions.update(role.id as number, payload));
    if (updateRole.meta.requestStatus === 'fulfilled') {
      const updatedMenu = await dispatch(commonMenuActions.getList());
      if (updatedMenu.meta.requestStatus === 'fulfilled') {
        navigate(`/admin/${ResourceURLList.userManagement.roles}`);
      }
    }
  };

  if (allMenus.length < 0) {
    return <h1>Please create menu first</h1>;
  }

  return (
    <Box>
      <Grid container spacing={2}>
        <Grid item xs={9}>
          <Box>
            <AdminTitleContainer>
              <AdminTitle variant="h5">Role Permission</AdminTitle>
            </AdminTitleContainer>
            <RoleMenuTrees
              selected={selected}
              setSelected={setSelected}
              selectedIds={selectedIds}
              setSelectedIds={setSelectedIds}
              roleMenus={roleMenus}
              mergedMenus={mergedMenus}
            />
          </Box>
        </Grid>
        <Grid item xs={3}>
          <Button
            variant="contained"
            color="primary"
            startIcon={<AddCircle />}
            onClick={handleCreatePayload}
            sx={{ position: 'fixed', top: '90%' }}
          >
            Save
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
};

export default EditRolePermission;
