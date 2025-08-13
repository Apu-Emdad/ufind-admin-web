import React, { useEffect, useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  styled,
  TextField,
  Button,
  FormHelperText,
} from '@mui/material';

import { Reports2Service } from '../reports-2-service';

import UDataTable from 'src/components/u-data-table';
import { HeadCell } from 'src/shared/models/u-data-table.model';
import HHInfoListTable from './hh-info-list-table';
import Loader from 'src/components/loader/loader';
import { AdminTitle, AdminTitleContainer, CreateSearchBox } from 'src/components/admin-title-box';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { Dayjs } from 'dayjs';

const headCells: HeadCell[] = [
  {
    id: 'sn',
    numeric: true,
    disablePadding: true,
    label: 'SN',
  },
  {
    id: 'hh_reference',
    numeric: true,
    disablePadding: false,
    label: 'HH Reference',
  },
  {
    id: 'full_name',
    numeric: true,
    disablePadding: false,
    label: 'Full Name',
  },
  {
    id: 'address',
    numeric: true,
    disablePadding: false,
    label: 'Address',
  },
  {
    id: 'member_nic',
    numeric: true,
    disablePadding: false,
    label: 'Member NIC',
  },
  {
    id: 'contact_number',
    numeric: true,
    disablePadding: false,
    label: 'Contact Number',
  },
  {
    id: 'created_at',
    numeric: true,
    disablePadding: false,
    label: 'Created',
  },
  {
    id: 'updated_at',
    numeric: true,
    disablePadding: false,
    label: 'Updated',
  },
  {
    id: 'action',
    numeric: true,
    disablePadding: false,
    label: 'View',
  },
];

// Capitalize helper
const capitalize = (str: string) => str.replace(/_/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase());

const HHInfoListComponent = () => {
  const reports2Service = new Reports2Service();

  const [householdInfosData, setHouseholdInfosData] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [startDate, setStartDate] = useState<Dayjs | null>(null);
  const [endDate, setEndDate] = useState<Dayjs | null>(null);
  const [dateError, setDateError] = useState('');

  const getReports = async () => {
    try {
      const res = await reports2Service.get({
        start_date: startDate ? startDate.format('YYYY-MM-DD') : undefined,
        end_date: endDate ? endDate.format('YYYY-MM-DD') : undefined,
        search: search,
      });
      setHouseholdInfosData(res);
    } catch (err: any) {
      setError('Failed to load household info');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getReports();
  }, []);

  const handleSearch = () => {
    if (startDate && endDate && startDate.isAfter(endDate)) {
      setDateError('Start date must be before or equal to end date.');
      return;
    }
    setDateError('');
    getReports();
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <Container maxWidth="xl">
      <Grid container>
        <Grid item md={12}>
          <Header>
            <HeaderContent>
              <Typography variant="h2">WBB HH List</Typography>
              <Typography variant="h4">Home - WBB HH List</Typography>
            </HeaderContent>
          </Header>

          <TotalListSection
            sx={{ width: '100%', mb: 2, borderRadius: '5px', boxShadow: 'hsl(0deg 0% 0% / 76%) 0px 8px 24px 1px' }}
          >
            <Grid container>
              <Grid item md={12}>
                <AdminTitleContainer sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <AdminTitle variant="h5">WBB HH List</AdminTitle>
                  <CreateSearchBox>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <Box display="flex" gap={2} flexWrap="wrap" p={2}>
                        <Box>
                          <DatePicker
                            label="Start Date"
                            value={startDate}
                            onChange={(newDate: any) => {
                              setStartDate(newDate);
                              setDateError('');
                            }}
                            slotProps={{
                              textField: {
                                error: !!dateError,
                              },
                            }}
                          />
                        </Box>
                        <Box>
                          <DatePicker
                            label="End Date"
                            value={endDate}
                            onChange={(newDate: any) => {
                              setEndDate(newDate);
                              setDateError('');
                            }}
                            slotProps={{
                              textField: {
                                error: !!dateError,
                              },
                            }}
                          />
                        </Box>
                        <TextField
                          variant="outlined"
                          value={search}
                          onChange={(e) => setSearch(e.target.value)}
                          placeholder="Search... nic, contact number"
                        />
                        <Button variant="contained" color="primary" onClick={handleSearch}>
                          Search
                        </Button>
                        {dateError && (
                          <FormHelperText error sx={{ width: '100%' }}>
                            {dateError}
                          </FormHelperText>
                        )}
                      </Box>
                    </LocalizationProvider>
                  </CreateSearchBox>
                </AdminTitleContainer>
                <UDataTable title="WBB HH List" headerCells={headCells} tableData={householdInfosData}>
                  <HHInfoListTable />
                </UDataTable>
              </Grid>
            </Grid>
          </TotalListSection>
        </Grid>
      </Grid>
    </Container>
  );
};

export default HHInfoListComponent;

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
