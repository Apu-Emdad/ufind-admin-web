import { useEffect } from 'react';
// prettier-ignore
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';
import { Permission } from 'src/shared/models/permission.model';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from 'src/redux';
import { ActionLinks } from 'src/components/action-links';
import { useAccess } from 'src/layouts/acl';
import { permissionTypeActions } from 'src/redux/store/permission-types/permission-type-actions';
import { useParams } from 'react-router-dom';

const AllPermissionsTable = () => {
  const permissions = useSelector((state: RootState) => state.permissionTypes.list as Permission[]);
  const { acl } = useAccess();
  const dispatch = useDispatch<AppDispatch>();
  const id = Number(useParams().id);

  useEffect(() => {
    dispatch(permissionTypeActions.getList());
  }, [dispatch]);

  const handleDelete = async (id: number) => {
    await dispatch(permissionTypeActions.delete(id));
  };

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
          {permissions.map((permission) => (
            <TableRow key={permission.id} sx={{ background: permission.id === id ? '#E3EEFA' : 'inherit' }}>
              <TableCell>{permission.name}</TableCell>
              <TableCell align="center">
                <ActionLinks item={permission} handleDelete={handleDelete} permission={acl} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default AllPermissionsTable;
