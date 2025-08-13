// prettier-ignore
import {
  Grid, Box, Button, TextField, IconButton, TableContainer, Paper, Table, TableHead, TableRow, TableCell, TableBody
} from '@mui/material';
import { SearchOutlined } from '@mui/icons-material';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AdminTitle, AdminTitleContainer, CreateSearchBox } from 'src/components/admin-title-box';
import { AdminCategoryService } from '..';
import { Category } from 'src/shared/models/category.model';
import { useAccess } from 'src/layouts/acl';
import { ActionLinks } from 'src/components/action-links';
import { handleOnClick } from 'src/utils/handler';

const CategoryListComponent = () => {
  const [categories, setCategories] = useState<Category[]>([]);

  const getCategories = async () => {
    const response = await AdminCategoryService.get();
    setCategories(response.data.data as Category[]);
  };

  const { acl } = useAccess();

  useEffect(() => {
    getCategories();
  }, []);

  const handleDelete = async (id: number) => {
    await handleOnClick(
      () => AdminCategoryService.delete(id),
      () => getCategories(),
    );
  };

  const handlePublish = async (id: number, item: Category) => {
    const updatedItem = { is_active: !item.is_active };
    await handleOnClick(
      () => AdminCategoryService.updateStatus(id, updatedItem),
      () => getCategories(),
    );
  };

  return (
    <Grid container spacing={2}>
      <Grid item md={10} xs={12}>
        <Box>
          <AdminTitleContainer sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <AdminTitle variant="h5">Category List</AdminTitle>
            <CreateSearchBox>
              {acl?.can_add ? (
                <Link to="./create">
                  <Button variant="contained">Create New Category (+)</Button>
                </Link>
              ) : null}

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
                  {categories?.map((category) => (
                    <TableRow key={category.id}>
                      <TableCell>{category.name}</TableCell>
                      <TableCell align="center">
                        <ActionLinks
                          item={category}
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

export default CategoryListComponent;
