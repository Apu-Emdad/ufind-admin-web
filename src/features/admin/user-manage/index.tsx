import React from 'react';
import { Box, Container, Grid, Typography, styled } from '@mui/material';
import { UButton } from 'src/components/u-commons';
import { Link } from 'react-router-dom';
import UserManageTable from './components/user-manage-table';
import UDataTable from 'src/components/u-data-table';
import { HeadCell } from 'src/shared/models/u-data-table.model';

const headCells: HeadCell[] = [
  {
    id: 'sn',
    numeric: true,
    disablePadding: true,
    label: 'SN',
  },
  {
    id: 'user_name',
    numeric: true,
    disablePadding: false,
    label: 'User Name',
  },
  {
    id: 'contact',
    numeric: true,
    disablePadding: false,
    label: 'Contact',
  },
  {
    id: 'created_date',
    numeric: true,
    disablePadding: false,
    label: 'Created On',
  },
  {
    id: 'role',
    numeric: true,
    disablePadding: false,
    label: 'Role',
  },
  {
    id: 'status',
    numeric: true,
    disablePadding: false,
    label: 'Status',
  },
  {
    id: 'ui_access',
    numeric: true,
    disablePadding: false,
    label: 'UI Access',
  },
  {
    id: null,
    numeric: true,
    disablePadding: false,
    label: 'Action',
  },
];

const totalItems = [
  {
    id: 1,
    avater: 'F',
    user_name: 'francis_diluksion',
    user_email: 'francis.diluksion@gmail.com',
    data_collector_phone: '+94 12-345-6789',
    created_on: '11 June, 2024',
    role: 'Data Collector',
    ui_access: '09',
    status: 'active',
  },
  {
    id: 2,
    avater: 'K',
    user_name: 'kulendra_kalimuthu',
    user_email: 'kulendra.kalimuthu@gmail.com',
    data_collector_phone: '+94 13-345-6788',
    created_on: '11 June, 2024',
    role: 'Data Collector',
    ui_access: '09',
    status: 'active',
  },
  {
    id: 3,
    avater: 'N',
    user_name: 'niranjani_rajaratnam',
    user_email: 'niranjani.rajaratnam@gmail.com',
    data_collector_phone: '+94 14-345-6784',
    created_on: '11 June, 2024',
    role: 'Data Collector',
    ui_access: '06',
    status: 'active',
  },
  {
    id: 4,
    avater: 'S',
    user_name: 'saram_vincika',
    user_email: 'saram.vincika@gmail.com',
    data_collector_phone: '+94 14-345-6784',
    created_on: '11 June, 2024',
    role: 'Data Collector',
    ui_access: '09',
    status: 'active',
  },
];

const UserManage = () => {
  return (
    <Container maxWidth="xl">
      <Grid container>
        <Grid item md={12}>
          <React.Fragment>
            <Header>
              <HeaderContent>
                <Typography variant="h2">User Management</Typography>
              </HeaderContent>
              <HeaderButtonSection>
                <UButton>
                  <Link to={'/admin/user-manage/add'}>+ Add New User</Link>
                </UButton>
              </HeaderButtonSection>
            </Header>

            <TotalPopulationSection>
              <Grid container>
                <Grid item md={12}>
                  <UDataTable title="User Info List" headerCells={headCells} tableData={totalItems}>
                    <UserManageTable />
                  </UDataTable>
                </Grid>
              </Grid>
            </TotalPopulationSection>
          </React.Fragment>
        </Grid>
      </Grid>
    </Container>
  );
};

export default UserManage;

const TotalPopulationSection = styled(Grid)`
  margin-top: 22px;
`;

const HeaderButtonSection = styled(Box)`
  display: flex;
  column-gap: 12px;
  align-items: center;

  a {
    color: #fff;
    text-transform: capitalize;
  }
`;

const HeaderContent = styled(Box)`
  display: flex;
  flex-direction: column;
  row-gap: 2px;

  h2 {
    font-size: 18px;
    font-weight: bold;
    color: #172b4d;
    text-align: left;
    line-height: 24px;
  }

  h4 {
    font-size: 12px;
    line-height: 14px;
    color: #969696;
    font-weight: normal;
    text-align: left;
  }
`;

const Header = styled(Box)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 30px;
`;
