import { useEffect, useState } from 'react';
import { SearchOutlined } from '@mui/icons-material';
// prettier-ignore
import { Grid, Box, Button, TextField, IconButton, TableContainer, Paper, Table, TableHead, TableRow, TableCell, TableBody, } from '@mui/material';
import { Link } from 'react-router-dom';
import { AdminTitle, AdminTitleContainer } from 'src/components/admin-title-box';
import { CreateSearchBox } from 'src/components/admin-title-box/create-search-box';
import { AdminPageService } from '..';
import { Page } from 'src/shared/models/page.model';
import { ActionLinks } from 'src/components/action-links';
import { handleOnClick } from 'src/utils/handler';
import { useAccess } from 'src/layouts/acl';

const PageListComponent = () => {
  const [pages, setPages] = useState<Page[]>([]);

  const getPages = async () => {
    const response = await AdminPageService.get();
    setPages(response.data.data as Page[]);
  };

  const { acl } = useAccess();

  useEffect(() => {
    getPages();
  }, []);

  const handleDelete = async (id: number) => {
    await handleOnClick(
      () => AdminPageService.delete(id),
      () => getPages(),
    );
  };

  const handlePublish = async (id: number, item: Page) => {
    const updatedItem = { is_active: !item.is_active };
    await handleOnClick(
      () => AdminPageService.updateStatus(id, updatedItem),
      () => getPages(),
    );
  };

  return (
    <Grid container spacing={2}>
      <Grid item md={10} xs={12}>
        <Box>
          <AdminTitleContainer sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <AdminTitle variant="h5">Page List</AdminTitle>
            <CreateSearchBox>
              <Link to="./create">
                <Button variant="contained">Create New Page (+)</Button>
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
                  {pages.map((page) => (
                    <TableRow key={page.id}>
                      <TableCell>{page.name}</TableCell>
                      <TableCell align="center">
                        <ActionLinks
                          permission={acl}
                          item={page}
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

export default PageListComponent;
