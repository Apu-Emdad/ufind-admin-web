import React from 'react';
import { Box, Checkbox, Grid, TableRow, Typography, styled } from '@mui/material';
import { InputTextField, UButton } from 'src/components/u-commons';
import { UInfoCard } from 'src/components/u-info-card';
import { UChartParentCard } from 'src/components/u-chart-parent';
import {
  PieChart,
  Pie,
  ResponsiveContainer,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
} from 'recharts';
import DownloadBtn from 'src/assets/images/static/download_icon.svg';
import EditBtn from 'src/assets/images/static/edit_icon.svg';
import {
  UTableCell,
  TableActionSection,
  UTableDownloadBtn,
  UTableEditBtn,
} from 'src/components/u-data-table/component/styled';
import UDataTable from 'src/components/u-data-table';
import { HeadCell } from 'src/shared/models/u-data-table.model';

const GeneralInfoCardItems = [
  { id: 1, title: 'U FIND Registered Member', value: '50,500', color: '#186ADE' },
  { id: 2, title: 'Number of U-Find Users', value: '12,500', color: '#B018DE' },
  { id: 3, title: 'Data Update', value: '24.90%', color: '#21C388' },
  { id: 4, title: 'Total Data Collector', value: '50,500', color: '#DDC136' },
];

const data01 = [
  { name: 'Group A', value: 45, id: 1 },
  { name: 'Group B', value: 55, id: 2 },
];

const houseHoldTotal = [
  { name: 'Group A', value: 25, id: 1 },
  { name: 'Group B', value: 75, id: 2 },
];

const data = [
  { uv: 3000 },
  { name: 'Jan', uv: 5000 },
  { name: 'Feb', uv: 12000 },
  { name: 'Mar', uv: 12000 },
  { name: 'Apr', uv: 18890 },
  { name: 'May', uv: 2390 },
];

const data_update = [
  {
    name: 'Page A',
    uv: 4000,
    pv: 2400,
    amt: 2400,
  },
  {
    name: 'Page B',
    uv: 3000,
    pv: 1398,
    amt: 2210,
  },
  {
    name: 'Page C',
    uv: 2000,
    pv: 9800,
    amt: 2290,
  },
  {
    name: 'Page D',
    uv: 2780,
    pv: 3908,
    amt: 2000,
  },
  {
    name: 'Page E',
    uv: 1890,
    pv: 4800,
    amt: 2181,
  },
  {
    name: 'Page F',
    uv: 2390,
    pv: 3800,
    amt: 2500,
  },
  {
    name: 'Page G',
    uv: 3490,
    pv: 4300,
    amt: 2100,
  },
];

const RADIAN = Math.PI / 180;

const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, index: _ }: any) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text x={x} y={y} textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central">
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

const headCells: HeadCell[] = [
  {
    id: 'area',
    numeric: true,
    disablePadding: true,
    label: 'Area',
  },
  {
    id: 'population',
    numeric: true,
    disablePadding: false,
    label: 'Calories',
  },
  {
    id: 'hh_number',
    numeric: true,
    disablePadding: false,
    label: 'Number Of HH',
  },
  {
    id: 'data_update',
    numeric: true,
    disablePadding: false,
    label: 'Data Update(%)',
  },
  {
    id: 'total_data_collector',
    numeric: true,
    disablePadding: false,
    label: 'Total Data Collector',
  },
  {
    id: null,
    numeric: true,
    disablePadding: false,
    label: 'Action',
  },
];

const totalPopulationItems = [
  {
    id: 1,
    area: 'Colombo',
    population: '50,45000',
    hh_number: '45,055',
    data_update: '24.5%',
    total_data_collector: 175,
  },
];

export const GeneralAnalysis = () => {
  return (
    <React.Fragment>
      <Header>
        <HeaderContent>
          <Typography variant="h2">General Analysis</Typography>
          <Typography variant="h4">Home - Dashboards</Typography>
        </HeaderContent>
        <HeaderButtonSection>
          <SearchInput />
          <UButton>Dashboard</UButton>
        </HeaderButtonSection>
      </Header>

      <InfoCardItemSection container spacing={2}>
        {GeneralInfoCardItems?.map((item) => {
          return (
            <Grid item md={6} sm={6} xs={12}>
              <UInfoCard title={item.title} value={item.value} color={item.color} />
            </Grid>
          );
        })}
      </InfoCardItemSection>

      <InfoDemographicSection>
        <header>
          <h2>
            Demographic Overview of Sri Lanka{' '}
            <span>(To view the list of beneficiaries, search by NIC or name in the app's search bar)</span>
          </h2>
        </header>

        <Grid container spacing={2}>
          <Grid item md={6} sm={6} xs={12}>
            <UChartParentCard title="U FIND Registered Member" value="50,500">
              <ResponsiveContainer>
                <div style={{ position: 'relative', width: '300px', height: '300px' }} className="u-chart-div">
                  <PieChart height={300} width={300}>
                    <Pie
                      data={data01}
                      dataKey="value"
                      cx={'50%'}
                      cy={'50%'}
                      innerRadius={50}
                      outerRadius={80}
                      label={renderCustomizedLabel}
                      labelLine={false}
                    >
                      {data01?.map((item) => {
                        return (
                          <React.Fragment>
                            <Cell key={`${item.id}_${item.value}`} fill={item.id === 1 ? '#F6BF00' : '#186ADE'} />
                          </React.Fragment>
                        );
                      })}
                    </Pie>
                  </PieChart>
                  {/* <div className="u-chart-div__img-parent">
                    <div className="u-chart-div__img-parent__child">
                      <img
                        src="https://www.svgrepo.com/show/80307/world.svg"
                        width="50"
                        height="50"
                        style={{ display: 'block', margin: '0 auto' }}
                        alt="icon"
                        className="u-chart-div__img"
                      />
                    </div>
                  </div> */}
                </div>
              </ResponsiveContainer>
            </UChartParentCard>
          </Grid>

          <Grid item md={6} sm={6} xs={12}>
            <UChartParentCard title="Number of House Hold" value="12,500">
              <ResponsiveContainer>
                <div style={{ position: 'relative', width: '300px', height: '300px' }} className="u-chart-div">
                  <PieChart height={300} width={300}>
                    <Pie
                      data={houseHoldTotal}
                      dataKey="value"
                      cx={'50%'}
                      cy={'50%'}
                      label={renderCustomizedLabel}
                      labelLine={false}
                    >
                      {data01?.map((item) => {
                        return (
                          <React.Fragment>
                            <Cell key={`${item.id}_${item.value}`} fill={item.id === 1 ? '#B7FF6E' : '#186ADE'} />
                          </React.Fragment>
                        );
                      })}
                    </Pie>
                  </PieChart>
                </div>
              </ResponsiveContainer>
            </UChartParentCard>
          </Grid>

          <Grid item md={6} sm={6} xs={12}>
            <UChartParentCard title="Data Update ( Under U FIND)" value="24.90%" percentage="3.48">
              <ResponsiveContainer>
                <div style={{ position: 'relative', width: '300px', height: '300px' }} className="u-chart-div">
                  <LineChart
                    width={300}
                    height={200}
                    data={data}
                    margin={{
                      top: 10,
                      right: 30,
                      left: 0,
                      bottom: 0,
                    }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Line connectNulls type="monotone" dataKey="uv" stroke="#8884d8" fill="#8884d8" />
                  </LineChart>
                </div>
              </ResponsiveContainer>
            </UChartParentCard>
          </Grid>

          <Grid item md={6} sm={6} xs={12}>
            <UChartParentCard title="Data Update" value="2500" percentage="3.48">
              <ResponsiveContainer>
                <div style={{ position: 'relative', width: '300px', height: '300px' }} className="u-chart-div">
                  <BarChart width={300} height={300} data={data_update}>
                    <Bar dataKey="uv" fill="#8884d8" />
                  </BarChart>
                </div>
              </ResponsiveContainer>
            </UChartParentCard>
          </Grid>
        </Grid>
      </InfoDemographicSection>

      <TotalPopulationSection>
        <Grid container>
          <Grid item md={12}>
            <UDataTable title="Srilanka Total Population" headerCells={headCells} enableCheckbox tableData={[]}>
              {totalPopulationItems.map((row, index) => {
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
                    <UTableCell padding="checkbox">
                      <Checkbox
                        color="primary"
                        // checked={isItemSelected}
                        inputProps={{
                          'aria-labelledby': labelId,
                        }}
                      />
                    </UTableCell>
                    <UTableCell component="th" id={labelId} scope="row" padding="none" align="center">
                      {row.area}
                    </UTableCell>
                    <UTableCell align="left">{row.population}</UTableCell>
                    <UTableCell align="left">{row.hh_number}</UTableCell>
                    <UTableCell align="left">{row.data_update}</UTableCell>
                    <UTableCell align="left">{row.total_data_collector}</UTableCell>
                    <UTableCell align="left">
                      <TableRow sx={{ display: 'block', width: '100%' }}>
                        <TableActionSection>
                          <UTableDownloadBtn>
                            <img src={DownloadBtn} alt="" />
                          </UTableDownloadBtn>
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
  );
};

const TotalPopulationSection = styled(Grid)`
  margin-top: 22px;
`;

const InfoDemographicSection = styled(Grid)`
  margin-top: 35px;

  header {
    border-bottom: 1px solid #70707036;
    margin-bottom: 22px;

    h2 {
      color: #172b4d;
      font-size: 22px;
      font-weight: 600;
      text-align: left;
      display: flex;
      align-items: center;
      column-gap: 12px;

      span {
        color: #707070;
        font-size: 14px;
        text-align: left;
        line-height: 20px;
      }
    }
  }
`;

const InfoCardItemSection = styled(Grid)`
  margin-top: 18px;
`;

const SearchInput = styled(InputTextField)`
  background: #fff;
  border-radius: 4px;

  input {
    height: 40px;
    padding: 0 10px;
    color: #737373;
  }
`;

const HeaderButtonSection = styled(Box)`
  display: flex;
  column-gap: 12px;
  align-items: center;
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
