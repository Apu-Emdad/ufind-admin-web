import { Box, Button, styled, TableCell, Typography } from '@mui/material';
import { InputTextField } from 'src/components/u-commons';
import TablePagination from '@mui/material/TablePagination';
import { StyledComponent } from '@emotion/styled';

export const UTableCell = styled(TableCell)`
  border: 1px solid #f3f3f3;
  padding-left: 5px;
`;

export const UTableActionBtn = styled(Button)`
  border: 6px;
  width: 28px;
  height: 28px;
  display: grid;
  place-items: center;
`;

export const UTableActionBtn2 = styled(Button)`
  border: 2px;
  min-width: 28px;
  padding: 0 10px;
  height: 28px;
  display: grid;
  place-items: center;
  color: #172b4d;
  text-transform: capitalize;
  font-size: 12px;

  a {
    color: #172b4d;
  }
`;

export const TableActionSection = styled('div')`
  display: flex;
  width: 100%;
  column-gap: 10px;
  justify-content: flex-start;
`;

export const UTableApproveBtn = styled(UTableActionBtn2)`
  background: #b7ffc6;
`;

export const UTableRejectBtn = styled(UTableActionBtn2)`
  background: #ffb7b7;
`;

export const UTableDownloadBtn = styled(UTableActionBtn)`
  background: #e9f8f4;
`;

export const UTableEditBtn = styled(UTableActionBtn)`
  background: #f2eefc;
`;

export const TitleTypography = styled(Typography)`
  position: relative;
  color: #172b4d;
  font-weight: 600;
  font-size: 14px;
  line-height: 20px;

  &::before {
    content: '';
    width: 4px;
    height: 30px;
    background: #186ade;
    position: absolute;
    top: -6px;
    left: -10px;
  }
`;

export const SearchInputFiled = styled(InputTextField)`
  border: 1px solid #efefef;
  border-radius: 4px;
  padding: 0 15px;
  height: 42px;
  display: grid;
  place-items: center;
`;

export const FilterListSection = styled(Box)`
  display: flex;
  column-gap: 8px;

  .MuiButtonBase-root {
    font-size: 14px;
    padding: 0px 8px;
    min-width: fit-content;
  }
`;

export const UTableDefaultActionBtn = styled(Button)`
  background: #ffe9b7;
  border: 2px;
  padding: 10px;
  min-height: 35px;
  display: grid;
  place-items: center;
  color: #172b4d;
  font-weight: 600;
  font-size: 14px;
  text-align: left;
  line-height: 20px;
  text-transform: capitalize;

  a {
    color: #172b4d;
  }
`;

export const CustomizedTablePagination: StyledComponent<any> = styled(TablePagination)`
  .MuiTablePagination-spacer {
    display: none;
  }
`;

export const FooterSection = styled(Box)`
  width: 100%;
  display: flex;
  justify-content: space-between;
`;

export const PrevNextBtnSection = styled(Box)`
  display: flex;
  align-items: center;
`;

export const EntriesSection = styled(Box)`
  display: flex;
  column-gap: 10px;
  align-items: center;

  h2 {
    margin: 0;
    font-size: 14px;
    color: #172b4d;
    line-height: 20px;
    text-align: left;
  }
`;
