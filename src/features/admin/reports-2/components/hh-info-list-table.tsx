// prettier-ignore
import { IconButton, TableRow } from '@mui/material';
import { useContext } from 'react';
import { UDataTableContext } from 'src/components/u-data-table';
import { UTableCell } from 'src/components/u-data-table/component/styled';
import { Link } from 'react-router-dom';
import { RemoveRedEye } from '@mui/icons-material';

const HHInfoListTable = () => {
  const { rows, page, rowsPerPage } = useContext(UDataTableContext);

  const formatDate = (dateStr: any, format = 'DD MMM YYYY, h:mm A') => {
    const date = new Date(dateStr);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
    });
  };

  return (
    <>
      {rows?.map((row: any, index: number) => {
        const member = row?.json?.members_no?.find((member: any) => member?.member_nic === row?.member_nic);
        const fullName = member?.member_full_name || 'N/A';

        return (
          <TableRow key={row.id}>
            <UTableCell align="left">{page * rowsPerPage + index + 1}</UTableCell>
            <UTableCell align="left">{row?.hh_reference}</UTableCell>
            <UTableCell align="left">{fullName}</UTableCell>
            <UTableCell align="left">{row?.json?.address}</UTableCell>
            <UTableCell align="left">{row?.member_nic}</UTableCell>
            <UTableCell align="left">{row?.contact_number}</UTableCell>
            <UTableCell align="left">{formatDate(row?.created_at)}</UTableCell>
            <UTableCell align="left">{formatDate(row?.updated_at)}</UTableCell>
            <UTableCell align="left">
              <Link
                to={`/admin/settings/reports-2/details?member_nic=${encodeURIComponent(row?.member_nic)}&contact_number=${encodeURIComponent(row?.contact_number)}`}
              >
                <IconButton>
                  <RemoveRedEye color="secondary" />
                </IconButton>
              </Link>
            </UTableCell>
          </TableRow>
        );
      })}
    </>
  );
};

export default HHInfoListTable;
