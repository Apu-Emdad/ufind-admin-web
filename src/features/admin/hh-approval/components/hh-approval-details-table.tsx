// prettier-ignore
import { TableRow } from '@mui/material';
import { useContext } from 'react';
import { TableActionSection, UDataTableContext, UTableCell, UTableDefaultActionBtn } from 'src/components/u-data-table';
import { Link } from 'react-router-dom';

const HHApprovalDetailsListTable = () => {
  const { rows } = useContext(UDataTableContext);

  return (
    <>
      {rows?.map((member: any, index: number) => (
        <TableRow key={member.id}>
          <UTableCell align="center">{index + 1}</UTableCell>
          <UTableCell align="center">{member?.beneficiary_name}</UTableCell>
          <UTableCell align="center">{member?.beneficiary_nic_number}</UTableCell>
          <UTableCell>{member?.general_info?.hh_head_name}</UTableCell>
          <UTableCell align="center">Oblate Provincialate, Thodarpaham, 657/1 Hospital Road, Jaffna.</UTableCell>
          <UTableCell align="center">05</UTableCell>
          <UTableCell align="center">03</UTableCell>
          <UTableCell align="center">03</UTableCell>
          <UTableCell align="center">03</UTableCell>
          <UTableCell align="center">
            <TableActionSection>
              <UTableDefaultActionBtn>
                <Link to={`/admin/hh-approval/edit/${member?.general_info?.hh_number}`}>View Updates</Link>
              </UTableDefaultActionBtn>
            </TableActionSection>
          </UTableCell>
        </TableRow>
      ))}
    </>
  );
};

export default HHApprovalDetailsListTable;
