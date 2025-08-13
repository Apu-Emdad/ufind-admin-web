// prettier-ignore
import {
  Grid, Box, Button, TextField, IconButton, TableContainer, Paper, Table, TableHead, TableRow, TableCell, TableBody,
} from '@mui/material';
import { SearchOutlined } from '@mui/icons-material';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AdminTitle, AdminTitleContainer, CreateSearchBox } from 'src/components/admin-title-box';
import { User } from 'src/shared/models/user.model';
import { AdminUserService } from '..';
import { ActionLinks } from 'src/components/action-links';
import { handleOnClick } from 'src/utils/handler';
import { useAccess } from 'src/layouts/acl';
import { RoleMenu } from 'src/shared/models/role.model';
import { useSelector } from 'react-redux';
import { RootState } from 'src/redux';

const UserListComponent = () => {
  const [users, setUsers] = useState<User[]>([]);
  const roles = useSelector((state: RootState) => state.roles.list) as RoleMenu[];

  const getUsers = async () => {
    const response = await AdminUserService.get();
    const usersWithRoles = (response?.data?.data as any[]).map((user: any) => {
      const role = roles.find((role) => role.id === user.role_id);
      return {
        ...user,
        role_name: role ? role.name : 'No Role',
      };
    });
    setUsers(usersWithRoles as User[]);
  };

  const { acl } = useAccess();

  useEffect(() => {
    getUsers();
  }, []);

  const handleDelete = async (id: number) => {
    await handleOnClick(
      () => AdminUserService.delete(id),
      () => getUsers(),
    );
  };

  const handlePublish = async (id: number, item: User) => {
    const updatedItem = { is_active: !item.is_active };
    await handleOnClick(
      () => AdminUserService.updateStatus(id, updatedItem),
      () => getUsers(),
    );
  };

  return (
    <Grid container spacing={2}>
      <Grid item md={10} xs={12}>
        <Box>
          <AdminTitleContainer sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <AdminTitle variant="h5">Users List</AdminTitle>
            <CreateSearchBox>
              <Link to="./create">
                <Button variant="contained">Create New User (+)</Button>
              </Link>
              <TextField
                variant="outlined"
                placeholder="Search..."
                InputProps={{
                  endAdornment: (
                    <IconButton>
                      <SearchOutlined />
                    </IconButton>
                  ),
                }}
              />
            </CreateSearchBox>
          </AdminTitleContainer>
          <Box sx={{ p: 2, backgroundColor: '#fafafa' }}>
            <TableContainer component={Paper}>
              <Table sx={{ minWidth: 350 }}>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ width: '50%' }}>
                      <b>Name</b>
                    </TableCell>
                    <TableCell sx={{ width: '20%' }}>
                      <b>Role Name</b>
                    </TableCell>
                    <TableCell align="center">
                      <b>Action</b>
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {users?.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>{user.username}</TableCell>
                      <TableCell>{user.role_name}</TableCell>
                      <TableCell align="center">
                        <ActionLinks
                          item={user}
                          permission={acl}
                          handleDelete={handleDelete}
                          handlePublish={handlePublish}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        </Box>
      </Grid>
    </Grid>
  );
};

export default UserListComponent;
