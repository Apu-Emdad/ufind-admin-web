import { Link } from 'react-router-dom';
import { Box, Button, Container, Grid, IconButton, TextField } from '@mui/material';
import { AdminTitle, AdminTitleContainer, CreateSearchBox } from 'src/components/admin-title-box';
import { SearchOutlined } from '@mui/icons-material';
import { useAccess } from 'src/layouts/acl';
import { useEffect, useState } from 'react';
import { MerchantUserService } from './merchant-user-service';
import MerchantUserTable from './components/merchant-user-table';
import UDataTable from 'src/components/u-data-table';
import { HeadCell } from 'src/shared/models/u-data-table.model';

const MerchantUser = () => {
  const { acl } = useAccess();

  const headCells: HeadCell[] = [
    {
      id: 'sn',
      numeric: true,
      disablePadding: true,
      label: 'SN',
    },
    {
      id: 'username',
      numeric: true,
      disablePadding: false,
      label: 'Username',
    },
    {
      id: 'first_name',
      numeric: true,
      disablePadding: false,
      label: 'First Name',
    },
    {
      id: 'last_name',
      numeric: true,
      disablePadding: false,
      label: 'Last Name',
    },
    {
      id: 'email',
      numeric: true,
      disablePadding: false,
      label: 'Email',
    },
    {
      id: 'image_url',
      numeric: true,
      disablePadding: false,
      label: 'Image URL',
    },
    {
      id: 'action',
      numeric: true,
      disablePadding: false,
      label: 'Action',
    },
  ];

  const merchantUserService = new MerchantUserService();

  const [tableDataList, setTableDataList] = useState<any[]>([]);

  const callUserGetService = async () => {
    const res = await merchantUserService.get();
    setTableDataList(res?.data?.data as any[]);
  };

  useEffect(() => {
    callUserGetService();
  }, []);

  return (
    <Box sx={{ p: 1 }}>
      <Container>
        <Grid container spacing={2}>
          <Grid item md={12} xs={12}>
            <AdminTitleContainer sx={{ display: 'flex', justifyContent: 'space-between', columnGap: '10px' }}>
              <AdminTitle variant="h5"></AdminTitle>
              <CreateSearchBox>
                {acl?.can_add ? (
                  <Link to="./create">
                    <Button variant="contained">Create New User (+)</Button>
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
          </Grid>

          <Grid item md={12} xs={12}>
            <Box sx={{ p: 2, backgroundColor: '#fafafa' }}>
              {tableDataList?.length > 0 ? (
                <UDataTable title="Merchant User List" headerCells={headCells} tableData={tableDataList}>
                  <MerchantUserTable getUserList={callUserGetService} />
                </UDataTable>
              ) : null}
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default MerchantUser;
