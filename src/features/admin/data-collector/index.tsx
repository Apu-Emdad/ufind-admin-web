import React from 'react';
import { Box, Container, Grid, TableRow, Typography, styled } from '@mui/material';
import { UButton } from 'src/components/u-commons';
import EditBtn from 'src/assets/images/static/edit_icon.svg';
import Avatar from '@mui/material/Avatar';
import { Link } from 'react-router-dom';
import { UTableCell, TableActionSection, UTableEditBtn } from 'src/components/u-data-table/component/styled';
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
    id: 'data_category',
    numeric: true,
    disablePadding: false,
    label: 'Data Category',
  },
  {
    id: 'created_date',
    numeric: true,
    disablePadding: false,
    label: 'Created Date',
  },
  {
    id: 'group',
    numeric: true,
    disablePadding: false,
    label: 'Group',
  },
  {
    id: 'ui_access',
    numeric: true,
    disablePadding: false,
    label: 'UI Access',
  },
  {
    id: 'status',
    numeric: true,
    disablePadding: false,
    label: 'Status',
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
    user_name: 'User1',
    user_email: 'data.collector@gmail.com',
    data_category: 'Category 1',
    data_collector_phone: '01755-454545',
    created_date: '11 June, 2024',
    group: '01',
    ui_access: '09',
    status: 'active',
  },
];

const DataCollector = () => {
  return (
    <Container maxWidth="xl">
      <Grid container>
        <Grid item md={12}>
          <React.Fragment>
            <Header>
              <HeaderContent>
                <Typography variant="h2">Data Collector</Typography>
                <Typography variant="h4">Home - Data Collector</Typography>
              </HeaderContent>
              <HeaderButtonSection>
                <UButton>
                  <Link to={'/admin/data-collector/add'}>+ Add Data Collector</Link>
                </UButton>
              </HeaderButtonSection>
            </Header>

            <TotalPopulationSection>
              <Grid container>
                <Grid item md={12}>
                  <UDataTable title="Data Collector List" headerCells={headCells} tableData={[]}>
                    {totalItems.map((row, index) => {
                      // const isItemSelected = isSelected(row.id);
                      const labelId = `enhanced-table-checkbox-${index}`;

                      return (
                        <TableRow
                          hover
                          // onClick={(event) => handleClick(event, row.id)}
                          role="checkbox"
                          // aria-checked={isItemSelected}
                          tabIndex={-1}
                          key={row.id}
                          // selected={isItemSelected}
                          sx={{ cursor: 'pointer' }}
                        >
                          <UTableCell component="th" id={labelId} scope="row" padding="none" align="center">
                            01
                          </UTableCell>
                          <UTableCell align="right">
                            <div style={{ display: 'flex', columnGap: '5px' }}>
                              <div>
                                <Avatar
                                  alt="Remy Sharp"
                                  src="https://images.pexels.com/photos/4473796/pexels-photo-4473796.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                                />
                              </div>
                              <div>
                                <div>{row.user_name}</div>
                                <div>{row.user_email}</div>
                              </div>
                            </div>
                          </UTableCell>
                          <UTableCell align="right">
                            <div>
                              <div>{row.data_category}</div>
                              <div>{row.data_collector_phone}</div>
                            </div>
                          </UTableCell>
                          <UTableCell align="right">{row.created_date}</UTableCell>
                          <UTableCell align="right">{row.group}</UTableCell>
                          <UTableCell align="right">{row.ui_access}</UTableCell>
                          <UTableCell align="right">{row.status}</UTableCell>
                          <UTableCell align="right">
                            <TableRow sx={{ display: 'block', width: '100%' }}>
                              <TableActionSection>
                                <UTableEditBtn>
                                  <img src={EditBtn} alt="" />
                                </UTableEditBtn>
                              </TableActionSection>
                            </TableRow>
                          </UTableCell>
                        </TableRow>
                      );
                    })}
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

export default DataCollector;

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
