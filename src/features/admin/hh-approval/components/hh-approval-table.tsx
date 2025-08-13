// prettier-ignore
import { TableRow } from '@mui/material';
import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { UDataTableContext } from 'src/components/u-data-table';
import { UTableCell, TableActionSection, UTableDefaultActionBtn } from 'src/components/u-data-table/component/styled';

const HHApprovalTable = () => {
  const { rows } = useContext(UDataTableContext);

  return (
    <>
      {rows?.map((row: any, index: number) => (
        <TableRow key={row.id}>
          <UTableCell align="left">{index + 1}</UTableCell>
          <UTableCell>{row?.username}</UTableCell>
          <UTableCell align="left">Jaffna, Northern</UTableCell>
          <UTableCell align="left">Samsung Tab 0055</UTableCell>
          <UTableCell align="left">
            <span style={{ color: '#8D153A', fontWeight: 'bold' }}>{row?.user_apply_count}</span>
          </UTableCell>
          <UTableCell align="left">
            <TableActionSection>
              <UTableDefaultActionBtn>
                <Link to={`/admin/hh-approval/${row.id}`}>View HH for Approve</Link>
              </UTableDefaultActionBtn>
            </TableActionSection>
          </UTableCell>
        </TableRow>
      ))}
    </>
  );
};

export default HHApprovalTable;
