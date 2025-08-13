// prettier-ignore
import { TableRow } from '@mui/material';
import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { UDataTableContext } from 'src/components/u-data-table';
import { UTableCell, TableActionSection, UTableDefaultActionBtn } from 'src/components/u-data-table/component/styled';

const HHApprovalListTable = () => {
  const { rows } = useContext(UDataTableContext);

  return (
    <>
      {rows?.map((row: any, index: number) => (
        <TableRow key={row.id}>
          <UTableCell align="left">{index + 1}</UTableCell>
          <UTableCell align="left">{row?.household_infos_hh_number}</UTableCell>
          {/* <UTableCell>{row?.general_infos_beneficiary_name}</UTableCell> */}
          <UTableCell align="left">{row?.member_infos_address}</UTableCell>
          <UTableCell align="left">{row?.total_hh_count}</UTableCell>
          <UTableCell align="left">
            <span style={{ color: '#8D153A', fontWeight: 'bold' }}>{row?.total_apply_hh_count}</span>{' '}
          </UTableCell>
          <UTableCell align="left">
            <TableActionSection>
              <UTableDefaultActionBtn
                disabled={row?.total_apply_hh_count == 0 ? true : false}
                sx={{
                  background: row?.total_apply_hh_count == 0 ? '#bdbdbd' : '',
                  cursor: row?.total_apply_hh_count == 0 ? 'not-allowed' : '',
                }}
              >
                <Link
                  to={`/admin/hh-approval/edit/${row?.household_infos_hh_number}/${row?.household_infos_merchant_user_id}`}
                >
                  View Updates
                </Link>
              </UTableDefaultActionBtn>
            </TableActionSection>
          </UTableCell>
        </TableRow>
      ))}
    </>
  );
};

export default HHApprovalListTable;
