import { useEffect, useState } from 'react';
import { Box, Container, Grid, Typography, styled } from '@mui/material';
import { MerchantUserService } from '../user-management/merchant-user/merchant-user-service';
import HHApprovalTable from './components/hh-approval-table';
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
    id: 'data_collector_name',
    numeric: true,
    disablePadding: false,
    label: 'Username',
  },
  {
    id: 'assign_location',
    numeric: true,
    disablePadding: false,
    label: 'Assign Location',
  },
  {
    id: 'device',
    numeric: true,
    disablePadding: false,
    label: 'Device',
  },
  {
    id: 'hh_approval_pending',
    numeric: true,
    disablePadding: false,
    label: 'HH Approval Pending',
  },
  {
    id: 'action',
    numeric: true,
    disablePadding: false,
    label: 'Action',
  },
];

export const HHApproval = () => {
  const merchantUserService = new MerchantUserService();
  const [merchantUsers, setMerchantUsers] = useState<Array<any>>([]);

  useEffect(() => {
    const callMerchantUserList = async () => {
      const res = await merchantUserService.get();
      setMerchantUsers((res?.data as any)?.data);
    };

    callMerchantUserList();
  }, []);
  return (
    <Container maxWidth="xl">
      <Grid container>
        <Grid item md={12}>
          <Header>
            <HeaderContent>
              <Typography variant="h2">HH Data Approval</Typography>
              <Typography variant="h4">Home - Approval</Typography>
            </HeaderContent>
          </Header>

          <TotalListSection>
            <Grid container>
              <Grid item md={12}>
                <UDataTable title="HH Data Approval List" headerCells={headCells} tableData={merchantUsers}>
                  <HHApprovalTable />
                </UDataTable>
              </Grid>
            </Grid>
          </TotalListSection>
        </Grid>
      </Grid>
    </Container>
  );
};

const TotalListSection = styled(Grid)`
  margin-top: 22px;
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
