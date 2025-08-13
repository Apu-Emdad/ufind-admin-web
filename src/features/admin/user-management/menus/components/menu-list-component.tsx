import { Box, Button, Grid, IconButton, TextField } from '@mui/material';
import { MenuTrees } from './index';
import { AdminTitle, AdminTitleContainer, CreateSearchBox } from 'src/components/admin-title-box';
import { SearchOutlined } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { useAccess } from 'src/layouts/acl';

const MenuListComponent = () => {
  const { acl } = useAccess();

  return (
    <Box sx={{ p: 1 }}>
      <Grid container spacing={2}>
        {/*++++ content left starts ++++*/}
        <Grid item md={10} xs={12}>
          <AdminTitleContainer sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <AdminTitle variant="h5">Menu List</AdminTitle>
            <CreateSearchBox>
              {acl?.can_add ? (
                <Link to="./create">
                  <Button variant="contained">Create New Menu (+)</Button>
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
          <MenuTrees />
        </Grid>
        {/*----content left ends ----*/}
      </Grid>
    </Box>
  );
};

export default MenuListComponent;
