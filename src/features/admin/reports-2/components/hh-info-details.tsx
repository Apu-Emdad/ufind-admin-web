import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Box,
  Typography,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  styled,
  Grid,
} from '@mui/material';
import { Reports2Service } from '../reports-2-service';
import { UCreateContainerHeaderContent, UCreateContainerHeaderContentParent } from 'src/components/u-commons';
import { BackButton } from 'src/components/back-button';
import Loader from 'src/components/loader/loader';

// Helper to convert field names to readable headers
const formatKey = (key: string) => key.replace(/_/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase());

// Renders one table with field names as headers and values as rows
const renderObjectAsTable = (obj: any) => {
  if (!obj) return <Typography>No data</Typography>;

  const hhInfo = { ...obj };

  delete hhInfo['members_no'];
  delete hhInfo['_attachments'];
  delete hhInfo['income_group'];
  delete hhInfo['expense_group'];
  delete hhInfo['member_group_summary'];

  const keys = Object.keys(hhInfo);

  return (
    <TableContainer component={Paper}>
      <Table size="small">
        <TableHead>
          <TableRow>
            {keys.map((key) => (
              <TableCell key={key}>
                <strong>{formatKey(key)}</strong>
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            {keys.map((key) => (
              <TableCell key={key}>
                {typeof hhInfo[key] === 'object' ? JSON.stringify(hhInfo[key]) : String(hhInfo[key])}
              </TableCell>
            ))}
          </TableRow>
        </TableBody>
      </Table>
    </TableContainer>
  );
};

// Renders an array of objects as multiple tables (1 row per object)
const renderArrayOfObjectsAsTable = (arr: any[]) => {
  if (!arr || arr.length === 0) return <Typography>No data</Typography>;

  const keys = Object.keys(arr[0]);

  return (
    <TableContainer component={Paper}>
      <Table size="small">
        <TableHead>
          <TableRow>
            {keys.map((key) => (
              <TableCell key={key}>
                <strong>{formatKey(key)}</strong>
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {arr.map((item, idx) => (
            <TableRow key={idx}>
              {keys.map((key) => (
                <TableCell key={key}>
                  {typeof item[key] === 'object' ? JSON.stringify(item[key]) : String(item[key] ?? '')}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

// Tab Panel Component
type TabPanelProps = {
  value: number;
  index: number;
  children: React.ReactNode;
};

const TabPanel: React.FC<TabPanelProps> = ({ value, index, children }) => {
  return value === index ? <Box sx={{ p: 2 }}>{children}</Box> : null;
};

const HHInfoDetailsComponent: React.FC = () => {
  const [searchParams] = useSearchParams();
  const member_nic = searchParams.get('member_nic');
  const contact_number = searchParams.get('contact_number');
  const [tabIndex, setTabIndex] = useState<number>(0);
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const reports2Service = new Reports2Service();
        const res = await reports2Service.getById(member_nic as string, contact_number as string);
        setData(res);
      } catch (err) {
        setError('Failed to load data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [contact_number, member_nic]);

  if (loading) return <Loader />;
  if (error) return <Typography color="error">{error}</Typography>;
  if (!data) return <Typography>No data found.</Typography>;

  return (
    <Box p={3}>
      <TotalListSection sx={{ width: '100%', mb: 2 }}>
        <UCreateContainerHeaderContentParent sx={{ paddingTop: '20px' }}>
          <UCreateContainerHeaderContent>
            <BackButton URL={`/admin/settings/reports-2/`} />
          </UCreateContainerHeaderContent>

          <UCreateContainerHeaderContent>
            <Typography variant="h2">Household Details</Typography>
            <Typography variant="h4">Home - Household Details</Typography>
          </UCreateContainerHeaderContent>
        </UCreateContainerHeaderContentParent>

        <Tabs value={tabIndex} onChange={(e, newIndex) => setTabIndex(newIndex)}>
          <Tab label="HH Info" />
          <Tab label="Members" />
          <Tab label="Income Group" />
          <Tab label="Expense Group" />
          <Tab label="Member Summary" />
        </Tabs>

        <TabPanel value={tabIndex} index={0}>
          {renderObjectAsTable(data)}
        </TabPanel>

        <TabPanel value={tabIndex} index={1}>
          {renderArrayOfObjectsAsTable(data.members_no || [])}
        </TabPanel>

        <TabPanel value={tabIndex} index={2}>
          {renderArrayOfObjectsAsTable(data.income_group || [])}
        </TabPanel>

        <TabPanel value={tabIndex} index={3}>
          {renderArrayOfObjectsAsTable(data.expense_group || [])}
        </TabPanel>

        <TabPanel value={tabIndex} index={4}>
          {renderArrayOfObjectsAsTable(data.member_group_summary || [])}
        </TabPanel>
      </TotalListSection>
    </Box>
  );
};

export default HHInfoDetailsComponent;

const TotalListSection = styled(Grid)`
  margin-top: 22px;
`;
