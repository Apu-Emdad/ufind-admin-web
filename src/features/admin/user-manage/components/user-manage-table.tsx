// prettier-ignore
import { Avatar, TableRow } from '@mui/material';
import { useContext } from 'react';
import EditBtn from 'src/assets/images/static/edit_icon.svg';
import { UDataTableContext } from 'src/components/u-data-table';
import { UTableCell, TableActionSection, UTableEditBtn } from 'src/components/u-data-table/component/styled';

const UserManageTable = () => {
  const { rows } = useContext(UDataTableContext);

  return (
    <>
      {rows?.map((row: any, index: number) => (
        <TableRow hover role="checkbox" tabIndex={-1} key={row.id} sx={{ cursor: 'pointer' }}>
          <UTableCell scope="row" padding="none" align="left">
            {index + 1}
          </UTableCell>
          <UTableCell align="left">
            <div style={{ display: 'flex', columnGap: '5px' }}>
              <div>
                <Avatar>{row?.avater}</Avatar>
              </div>
              <div>
                <div>{row?.user_name}</div>
                <div>{row?.user_email}</div>
              </div>
            </div>
          </UTableCell>
          <UTableCell align="left">
            <div>
              <div>{row?.contact}</div>
              <div>{row?.data_collector_phone}</div>
            </div>
          </UTableCell>
          <UTableCell align="left">{row?.created_on}</UTableCell>
          <UTableCell align="left">{row?.role}</UTableCell>
          <UTableCell align="left">{row?.ui_access}</UTableCell>
          <UTableCell align="left">{row?.status}</UTableCell>
          <UTableCell align="left">
            <TableRow sx={{ display: 'block', width: '100%' }}>
              <TableActionSection>
                <UTableEditBtn>
                  <img src={EditBtn} alt="" />
                </UTableEditBtn>
              </TableActionSection>
            </TableRow>
          </UTableCell>
        </TableRow>
      ))}
    </>
  );
};

export default UserManageTable;
