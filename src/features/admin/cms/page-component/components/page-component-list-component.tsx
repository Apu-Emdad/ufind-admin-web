import { SearchOutlined } from '@mui/icons-material';
// prettier-ignore
import { Grid, Box, Button, TextField, IconButton, TableContainer, Paper, Table, TableHead, TableRow, TableCell, TableBody, } from '@mui/material';
import { Link } from 'react-router-dom';
import { AdminTitle, AdminTitleContainer, CreateSearchBox } from 'src/components/admin-title-box';
import { useEffect, useState } from 'react';
import { AdminPageComponentService } from '..';
import { PageComponent } from 'src/shared/models/page-component.model';
import { ActionLinks } from 'src/components/action-links';
import { useAccess } from 'src/layouts/acl';
import { handleOnClick } from 'src/utils/handler';
// import { useRoleMenu } from 'src/layouts/admin';

const PageComponentListComponent = () => {
  const [pageComponents, setPageComponents] = useState<PageComponent[]>([]);

  const getPageComponents = async () => {
    const response = await AdminPageComponentService.get();
    setPageComponents(response.data.data as PageComponent[]);
  };

  const { acl } = useAccess();

  useEffect(() => {
    getPageComponents();
  }, []);

  const handleDelete = async (id: number) => {
    await handleOnClick(
      () => AdminPageComponentService.delete(id),
      () => getPageComponents(),
    );
  };

  const handlePublish = async (id: number, item: PageComponent) => {
    const updatedItem = { is_active: !item.is_active };
    await handleOnClick(
      () => AdminPageComponentService.updateStatus(id, updatedItem),
      () => getPageComponents(),
    );
  };

  return (
    <Grid container spacing={2}>
      <Grid item md={10} xs={12}>
        <Box>
          <AdminTitleContainer sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <AdminTitle variant="h5">Component List</AdminTitle>
            <CreateSearchBox>
              <Link to="./create">
                <Button variant="contained">Create New Component (+)</Button>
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
                    <TableCell sx={{ width: '60%' }}>
                      <b>Name</b>
                    </TableCell>
                    <TableCell align="center">
                      <b>Action</b>
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {pageComponents.map((pageComponent) => (
                    <TableRow key={pageComponent.id}>
                      <TableCell>{pageComponent.name}</TableCell>
                      <TableCell align="center">
                        <ActionLinks
                          item={pageComponent}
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

export default PageComponentListComponent;
