import React, { useEffect, useState } from 'react';

import {
  Box,
  Container,
  Grid,
  MenuItem,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  styled,
} from '@mui/material';
import { UButton, UCreateFieldSection, UCreateSelectFormControl } from 'src/components/u-commons';

// import UDataTable, { HeadCell, UTableCell } from 'src/components/u-data-table';

import { ReportsService } from '../reports-service';
import { processExcellDataForMemberInfo } from '../process-data';
import { useSelector } from 'react-redux';
import { RootState } from 'src/redux/store/app-store';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import { excludedKeys } from '../exclude-key-list';
import TranslateIcon from '@mui/icons-material/Translate';
import { languages } from '../lang';
import { UTableCell } from 'src/components/u-data-table/component/styled';
import UDataTable from 'src/components/u-data-table';
import { HeadCell } from 'src/shared/models/u-data-table.model';

interface CustomHeaderCell extends HeadCell {
  value?: any;
}

const headCells: CustomHeaderCell[] = [
  {
    id: 'sn',
    numeric: true,
    disablePadding: true,
    label: 'SN',
  },
  {
    id: 'hh_number',
    numeric: true,
    disablePadding: false,
    label: 'HH ID',
  },
  {
    id: 'nic_number',
    numeric: true,
    disablePadding: false,
    label: 'NIC Number',
  },
  {
    id: 'full_name',
    numeric: true,
    disablePadding: false,
    label: 'Name',
  },
  {
    id: 'mobile_no',
    numeric: false,
    disablePadding: false,
    label: 'Phone Number',
  },
];

const Reports = () => {
  const reportsService = new ReportsService();
  const i18nLocale = useSelector((state: RootState) => state.languages.i18nLocale);

  const [reportsHeader, setReportsHeader] = useState<any[]>([]);
  const [dropdownData, setDropdownData] = useState<any[]>([]);

  const [currentReportData, setCurrentReportData] = useState<any[]>([]);

  const [currentSelectedLanguage, setCurrentSelectedLanguage] = useState<any>('en');

  const changeCurrentSelectedLanguage = (lang: string) => {
    setCurrentSelectedLanguage(lang);
  };

  // useEffect(() => {
  //   setDropdownData(i18nLocale as any);
  // }, [i18nLocale]);

  useEffect(() => {
    setDropdownData(languages as any);
  }, []);

  useEffect(() => {
    const getReports = async () => {
      const res = await reportsService.get();

      const updatedProcessData = processExcellDataForMemberInfo(res?.data?.data);
      generateIncomeHeader(updatedProcessData);
      setCurrentReportData(updatedProcessData);
    };

    getReports();
  }, [dropdownData]);

  useEffect(() => {
    setReportsHeader(headCells);
  }, []);

  useEffect(() => {
    generateIncomeHeader(currentReportData);
  }, [currentSelectedLanguage, dropdownData]);

  const exportToExcel = (reportsHeader: any[], currentReportData: any[], fileName = 'report.xlsx') => {
    if (!reportsHeader || reportsHeader.length === 0) return;

    // Extract column headers
    const headers = reportsHeader.map((header) => header.label || header.name); // Adjust key if needed

    // Convert data to worksheet format
    const data = currentReportData.map((dataItem, index) =>
      reportsHeader.map(
        (header) => (header.id === 'sn' ? index + 1 : getDropdownValue(header, dataItem, 'xl')), // If "sn", use serial number
      ),
    );

    // Combine headers & data
    const worksheet = XLSX.utils.aoa_to_sheet([headers, ...data]);

    // Create workbook
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Report');

    // Write and save file
    const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    const blob = new Blob([excelBuffer], { type: 'application/octet-stream' });
    saveAs(blob, fileName);
  };

  const generateIncomeHeader = (data: any) => {
    if (data.length === 0) return [...headCells];

    const headerData = [...headCells];

    for (const key in data[0]) {
      if (key === 'hh_number' || key === 'nic_number' || key === 'full_name' || key === 'mobile_no') {
        const obj = headerData.find((obj) => obj.id === key);

        if (obj) {
          obj.value = data[0][key];
        }
        continue;
      }

      if ((excludedKeys as any)[key]) continue;

      let updatedKey = key;

      if (redirectedFieldName[updatedKey]) updatedKey = redirectedFieldName[updatedKey];

      if (
        dropdownData &&
        (dropdownData as any)[`${currentSelectedLanguage}`] &&
        (dropdownData as any)[`${currentSelectedLanguage}`][`${updatedKey}_label`]?.options.length > 0 &&
        (dropdownData as any)[`${currentSelectedLanguage}`][`${updatedKey}_label`]?.options[0]?.title
      ) {
        headerData.push({
          id: `${updatedKey}`,
          numeric: true,
          disablePadding: false,
          label: `${(dropdownData as any)[`${currentSelectedLanguage}`][`${updatedKey}_label`]?.options[0]?.title}`,
        });
      } else {
        headerData.push({
          id: `${updatedKey}`,
          numeric: true,
          disablePadding: false,
          label: `${updatedKey}`,
        });
      }
    }

    setReportsHeader(headerData);
  };

  function isValidJSON(str: any) {
    try {
      JSON.parse(str);
      return true;
    } catch (e) {
      return false;
    }
  }

  function isEmptyArray(data: any) {
    try {
      // Parse the JSON string
      const parsedData = JSON.parse(data);

      // Check if it's an array and empty
      return Array.isArray(parsedData) && parsedData.length === 0;
    } catch (e) {
      return false; // If JSON parsing fails, it's not a valid JSON array
    }
  }

  const conditionalKeys: any = {
    have_owns_vehicles: 'number_of_vehicles,vehicles_type',
    have_economic_machinery: 'machinery_type',
    have_animal_husbandry_livestock: 'animal_husbandry_livestock_type',
    expenses_category: 'family_monthly_expenses',
    lost_income_6_month: 'income_lost',
    have_land: 'amount_of_land',
    // monthly_fuel_amount: 'monthly_fuel_amount_type',
    loss_of_livelihood: 'loss_of_livelihood_type',
    family_monthly_income: 'income_category',
    monthly_income: 'income_category',
    // difficulties: 'extent_difficulty',
  };

  const redirectedFieldName: any = {
    member_img_url: 'member_photo',
    medical_records_img: 'medical_records',
    samurdhi_bank_account_no: 'samurdhi_account',
    samurdhi_benefit_value: 'samurdhi_amount',
    has_electricity: 'electricity_consumer',
    income_category: 'monthly_income',
    expenses_category: 'monthly_expenses',
    hh_serial_no: 'member_serial_no',
    family_monthly_income: 'monthly_income',
  };

  const getDropdownValue = (key: any, data: any, dataFormat = 'table') => {
    let itemKey = key?.id;
    const dataValue = data[itemKey];

    if (itemKey === 'family_monthly_income') {
      itemKey = 'monthly_income';
    }

    if (conditionalKeys[itemKey]) {
      if (dataValue !== 1 && typeof dataValue === 'string' && !dataValue.toString().includes(',')) return 'N/A';

      const childObj = conditionalKeys[itemKey];

      if (childObj.includes(',')) {
        const childObjValues = childObj.split(',');
        const options = dropdownData[currentSelectedLanguage][`${childObjValues[1]}_dropdown`]?.options;
        const countsKey = childObjValues[0];
        const dataList = data[countsKey];

        const optionsData = isValidJSON(dataList) ? JSON.parse(dataList) : dataList;

        // return;
        if (dataList?.length === 0 && options?.length === 0) return 'N/A';
        const dataValues = [];

        if (Array.isArray(optionsData)) {
          for (const obj of optionsData) {
            for (const [key1, item] of Object.entries(obj)) {
              const dataValueObj = options?.filter((dataObj: any) => Number(dataObj.value) === Number(key1));
              if (dataValueObj)
                dataValues.push({
                  value: dataValueObj[0]?.title,
                  quantity: item,
                });
            }
          }
        }

        if (dataValues?.length === 0) return 'No Data';

        if (dataFormat === 'table') {
          return (
            <TableContainer component={Paper} sx={{ minWidth: 'fit-content' }}>
              <Table sx={{ minWidth: 'fit-content' }} size="small" aria-label="a dense table">
                <TableHead>
                  <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell align="right">Quantity</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {dataValues.map((row: any) => (
                    <TableRow key={row.value} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                      <TableCell component="th" scope="row">
                        {row.value}
                      </TableCell>
                      <TableCell align="right">{row?.quantity}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          );
        }

        return dataValues.length > 0 ? dataValues.map((item: any) => `${item.value}: ${item.quantity}`).join(', ') : '';
      } else {
        let options = dropdownData[currentSelectedLanguage][`${childObj}_dropdown`]?.options;
        let dataList = data[childObj];

        if (itemKey == 'expenses_category' || itemKey == 'monthly_income') {
          if (itemKey === 'monthly_income') {
            dataList = data['family_monthly_income'];
          }

          options = dropdownData[currentSelectedLanguage][`${itemKey}_dropdown`]?.options;

          const optionsData = dataList?.includes('[') && isValidJSON(dataList) ? JSON.parse(dataList) : dataList;
          const values = [];

          if (Array.isArray(optionsData)) {
            for (const obj of optionsData) {
              for (const [key1, item] of Object.entries(obj)) {
                const dataValueObj = options?.filter((dataObj: any) => Number(dataObj.value) === Number(key1));

                if (dataValueObj && dataValueObj?.length > 0)
                  values.push({
                    value: dataValueObj[0]?.title,
                    quantity: item,
                  });
              }
            }
          }

          if (dataFormat === 'table') {
            if (values?.length > 0)
              return (
                <TableContainer component={Paper} sx={{ minWidth: 'fit-content' }}>
                  <Table sx={{ minWidth: 'fit-content' }} size="small" aria-label="a dense table">
                    <TableHead>
                      <TableRow>
                        <TableCell>Name</TableCell>
                        <TableCell align="right">Quantity</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {values.map((row: any) => (
                        <TableRow key={row.value} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                          <TableCell component="th" scope="row">
                            {row.value}
                          </TableCell>
                          <TableCell align="right">{row?.quantity}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              );

            return 'N/A';
          }

          return values.length > 0 ? values.map((item: any) => `${item.value}: ${item.quantity}`).join(', ') : '';
        }

        const dataValues = [];

        if (dataList?.includes(',')) {
          const optionsData = dataList.split(',');

          for (const value of optionsData) {
            const data = options?.filter((item: any) => item?.value === value);
            if (data && data?.length > 0) dataValues.push(data[0]?.title);
          }
        } else {
          if (!options) {
            dataValues.push(dataList);
          } else {
            const data = options?.filter((item: any) => item?.value === dataList);

            if (data && data?.length > 0) dataValues.push(data[0]?.title);
          }
        }

        if (dataFormat === 'table')
          return dataValues.length > 0
            ? dataValues.map((value, index) => (
                <p key={`${key}_${index}`} title={value}>
                  {value}
                </p>
              ))
            : dataValues;

        return dataValues.length > 0 ? dataValues.join(', ') : '';
      }
    }

    if (key?.id === 'mobile_no') return dataValue;

    if (dataValue && typeof dataValue === 'string' && isEmptyArray(dataValue)) return null;

    if (dataValue && typeof dataValue === 'string' && dataValue?.includes(',')) {
      const toGetValues = dataValue.split(',');
      // const toGetValues = key.value.split(',');
      const dropdowns = (dropdownData as any)[`${currentSelectedLanguage}`][`${itemKey}_dropdown`]?.options;
      const values = [];

      if (dropdowns && dropdowns.length > 0) {
        for (const data of dropdowns) {
          if (toGetValues.includes(data?.value) && !(values as any)?.includes(data?.title)) {
            values.push(data?.title);
          }
        }
      }

      if (dataFormat === 'table')
        return values.length > 0
          ? values.map((value, index) => (
              <p key={`${key}_${index}`} title={value}>
                {value}
              </p>
            ))
          : values;

      return values.length > 0 ? values.join(', ') : '';
    }

    if (!isNaN(dataValue)) {
      const dropdowns = (dropdownData as any)[`${currentSelectedLanguage}`][`${itemKey}_dropdown`]?.options;

      if (dropdowns && dropdowns.length > 0) {
        const data = dropdowns.filter((item: any) => Number(item?.value) === Number(dataValue));

        if (data) return data[0]?.title;
      }

      return dataValue;
    }

    return dataValue;
  };

  const getFileName = (prefix = 'report') => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0'); // Ensure 2-digit format
    const day = String(now.getDate()).padStart(2, '0');

    let hours = now.getHours(); // 2-digit hour
    const minutes = String(now.getMinutes()).padStart(2, '0'); // 2-digit minutes

    const ampm = hours >= 12 ? 'PM' : 'AM'; // Determine AM/PM
    hours = hours % 12 || 12; // Convert 24h to 12h format

    return `${year}_${month}_${day}_${hours}_${minutes}_${ampm}_${prefix}_${currentSelectedLanguage}.xlsx`;
  };

  return (
    <Container maxWidth="xl">
      <Grid container>
        <Grid item md={12}>
          <React.Fragment>
            <Header>
              <HeaderContent>
                <Typography variant="h2">Reports</Typography>
              </HeaderContent>
              <HeaderButtonSection>
                <UButton onClick={() => exportToExcel(reportsHeader, currentReportData, getFileName())}>
                  Export In Excel
                </UButton>
                <UCreateFieldSection>
                  {/* <label htmlFor="">Language</label> */}
                  <UCreateSelectFormControlUpdated fullWidth>
                    <Select
                      labelId="demo-simple-select-label"
                      id="demo-simple-select"
                      value={currentSelectedLanguage}
                      label="language"
                      onChange={(event) => changeCurrentSelectedLanguage(event.target.value)}
                    >
                      <MenuItem key={'en'} value={'en'}>
                        English
                      </MenuItem>
                      <MenuItem key={'ta'} value={'ta'}>
                        Tamil
                      </MenuItem>
                      <MenuItem key={'si'} value={'si'}>
                        Sinhala
                      </MenuItem>
                    </Select>
                    <TranslateIcon />
                  </UCreateSelectFormControlUpdated>
                </UCreateFieldSection>
              </HeaderButtonSection>
            </Header>

            <TotalPopulationSection>
              <Grid container>
                <Grid item md={12}>
                  <UDataTable title="User Info List" headerCells={reportsHeader} tableData={[]}>
                    {currentReportData?.length > 0 &&
                      currentReportData.map((dataItem: any, index: number) => {
                        return (
                          <TableRow key={`${dataItem?.id}-${index}`} hover role="checkbox" sx={{ cursor: 'pointer' }}>
                            <UTableCell scope="row" padding="none" align="left">
                              {index + 1}
                            </UTableCell>
                            {reportsHeader?.length > 0 &&
                              reportsHeader.map((item: any, index: number) => {
                                if (index === 0) return null;

                                return (
                                  <UTableCell
                                    key={`${item?.id}-${dataItem?.id}-${index}`}
                                    scope="row"
                                    padding="none"
                                    align="left"
                                  >
                                    {getDropdownValue(item, dataItem)}
                                  </UTableCell>
                                );
                              })}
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

export default Reports;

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

const UCreateSelectFormControlUpdated = styled(UCreateSelectFormControl)`
  background: #fff;
  display: flex;
  align-items: center;
  flex-direction: row;
  padding: 5px;

  .MuiSvgIcon-root {
    width: 15px !important;
  }
`;
