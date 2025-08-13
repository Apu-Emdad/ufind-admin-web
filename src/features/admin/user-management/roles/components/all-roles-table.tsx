import { useEffect } from 'react';
// prettier-ignore
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, IconButton } from '@mui/material';
import { Role } from 'src/shared/models/role.model';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from 'src/redux';
import { ActionLinks } from 'src/components/action-links';
import { menuActions } from 'src/redux/store/menu/menu-actions';
import { useAccess } from 'src/layouts/acl';
import { Menu } from 'src/shared/models/menu.model';
import { roleActions } from 'src/redux/store/roles/roles-actions';
import { ShouldShowHOC } from 'src/components/should-show-hoc';
import { PERMISSION_TYPES } from 'src/constants/permission-types';
import { Link } from 'react-router-dom';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';

const AllRolesTable = () => {
  const roles = useSelector((state: RootState) => state.roles.list as Role[]);
  const { acl } = useAccess();
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(roleActions.getList());
    dispatch(menuActions.getList());
  }, [dispatch]);

  const handleDelete = async (userId: number) => {
    await dispatch(roleActions.delete(userId));
  };

  const handlePublish = async (id: number, item: Menu) => {
    const updatedItem = { is_active: !item.is_active };
    await dispatch(roleActions.updateStatus(id, updatedItem));
  };

  const EditPermissionLink = ({ id }: any) =>
    ShouldShowHOC(
      () => (
        <Link to={`edit-permission/${id}`}>
          <IconButton>
            <RemoveRedEyeIcon color="secondary" />
          </IconButton>
        </Link>
      ),
      PERMISSION_TYPES.can_edit,
      acl,
    );

  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 350 }}>
        <TableHead>
          <TableRow>
            <TableCell sx={{ width: '60%' }}>
              <b>Name</b>
            </TableCell>
            <TableCell align="center">
              <b>Action</b>
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {roles.map((role) => (
            <TableRow key={role.id}>
              <TableCell>{role.name}</TableCell>
              <TableCell align="center">
                <ActionLinks item={role} handleDelete={handleDelete} permission={acl} handlePublish={handlePublish}>
                  <EditPermissionLink id={role.id} />
                </ActionLinks>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default AllRolesTable;
