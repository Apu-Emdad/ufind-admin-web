// prettier-ignore
import { TableRow } from '@mui/material';
import { ActionLinks } from 'src/components/action-links';
import { useContext } from 'react';
import { UDataTableContext } from 'src/components/u-data-table';
import { UTableCell } from 'src/components/u-data-table/component/styled';

const ProvinceTable = ({ handleDelete }: any) => {
  const { rows } = useContext(UDataTableContext);

  return (
    <>
      {rows?.map((province: any, index: number) => (
        <TableRow key={province.id}>
          <UTableCell align="center">{index + 1}</UTableCell>
          <UTableCell>{province.name}</UTableCell>
          <UTableCell>{province.longitude}</UTableCell>
          <UTableCell>{province.latitude}</UTableCell>
          <UTableCell align="center">
            <ActionLinks item={province} handleDelete={() => handleDelete(province?.id)} />
          </UTableCell>
        </TableRow>
      ))}
    </>
  );
};

export default ProvinceTable;
