import { Box, Grid, IconButton, TextField } from '@mui/material';
import { PermissionUpdateComponent, AllPermissionsTable } from './components';
import { AdminTitle, AdminTitleContainer } from 'src/components/admin-title-box';
import { SearchOutlined } from '@mui/icons-material';

const Permission = () => {
  return (
    <Box sx={{ p: 1 }}>
      <Grid container spacing={2}>
        <Grid item md={4} xs={12}>
          <PermissionUpdateComponent />
        </Grid>
        <Grid item md={8} xs={12}>
          <AdminTitleContainer sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <AdminTitle variant="h5">Permission List</AdminTitle>
            <Box>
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
            </Box>
          </AdminTitleContainer>
          <Box sx={{ p: 2, backgroundColor: '#fafafa' }}>
            <AllPermissionsTable />
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Permission;
