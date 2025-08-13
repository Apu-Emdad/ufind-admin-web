import { Box, Grid, IconButton, TextField } from '@mui/material';
import { RoleUpdateComponent, AllRolesTable } from './components';
import { AdminTitle, AdminTitleContainer } from 'src/components/admin-title-box';
import { SearchOutlined } from '@mui/icons-material';
import { useAccess } from 'src/layouts/acl';

const Role = () => {
  const { acl } = useAccess();

  return (
    <Box sx={{ p: 1 }}>
      <Grid container spacing={2}>
        {acl?.can_add && (
          <Grid item md={4} xs={12}>
            {/* <CreateRole /> */}
            <RoleUpdateComponent />
          </Grid>
        )}

        <Grid item md={8} xs={12}>
          {/* ++++ Users List Starts ++++ */}
          <Box>
            <AdminTitleContainer sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <AdminTitle variant="h5">Role List</AdminTitle>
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
              <AllRolesTable />
            </Box>
          </Box>
          {/* ---- Users List Starts Ends ---- */}
        </Grid>
      </Grid>
    </Box>
  );
};

export default Role;
