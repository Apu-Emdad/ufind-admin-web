import { Container, Grid, Typography, styled } from '@mui/material';
import HHApprovalListTable from './hh-approval-list-table';
import { UserApplyService } from '../user-apply-service';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { UCreateContainerHeaderContent, UCreateContainerHeaderContentParent } from 'src/components/u-commons';
import { BackButton } from 'src/components/back-button';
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
    id: 'hhid',
    numeric: true,
    disablePadding: false,
    label: 'HH ID',
  },
  // {
  //   id: 'hh_head',
  //   numeric: true,
  //   disablePadding: false,
  //   label: 'HH Head',
  // },
  {
    id: 'HH Location',
    numeric: true,
    disablePadding: false,
    label: 'HH Location',
  },
  {
    id: 'total_hh_member',
    numeric: true,
    disablePadding: false,
    label: 'Total HH Member',
  },
  {
    id: 'approval_required_count',
    numeric: true,
    disablePadding: false,
    label: 'Approval Required',
  },
  {
    id: 'action',
    numeric: true,
    disablePadding: false,
    label: 'Action',
  },
];

export const HHApprovalList = () => {
  const userApplyService = new UserApplyService();
  const [houseHoldList, setHouseHoldList] = useState<any>([]);
  const { merchant_user } = useParams();

  useEffect(() => {
    const callHouseHoldList = async () => {
      const res = await userApplyService.getByHHHead(Number(merchant_user));
      setHouseHoldList((res?.data as any)?.data);
    };

    if (merchant_user) {
      localStorage.setItem('merchant_user_id', merchant_user);
      callHouseHoldList();
    }
  }, [merchant_user]);

  return (
    <Container maxWidth="xl">
      <Grid container>
        <Grid item md={12}>
          <UCreateContainerHeaderContentParent sx={{ marginTop: '20px' }}>
            <UCreateContainerHeaderContent>
              <BackButton URL={`/admin/hh-approval/`} />
            </UCreateContainerHeaderContent>

            <UCreateContainerHeaderContent>
              <Typography variant="h2">HH Data Approval</Typography>
              <Typography variant="h4">Home - Approval - HH List - HH</Typography>
            </UCreateContainerHeaderContent>
          </UCreateContainerHeaderContentParent>

          <TotalListSection>
            <Grid container>
              <Grid item md={12}>
                <UDataTable title="HH Data Approval List" headerCells={headCells} tableData={houseHoldList}>
                  <HHApprovalListTable />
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
