// prettier-ignore
import { TableRow } from '@mui/material';
import { useContext } from 'react';
import { ActionLinks } from 'src/components/action-links';
import { UDataTableContext } from 'src/components/u-data-table';
import { UTableCell } from 'src/components/u-data-table/component/styled';

const I18nLocaleOptions = ({ permissions }: any) => {
  const { rows } = useContext(UDataTableContext);
  return (
    <>
      {rows?.map((iLocaleOption: any, index: number) => (
        <TableRow key={iLocaleOption.id}>
          <UTableCell align="center">{index + 1}</UTableCell>
          <UTableCell align="center">{iLocaleOption?.key}</UTableCell>
          <UTableCell>{iLocaleOption?.title}</UTableCell>
          <UTableCell align="center">{iLocaleOption?.lang_key}</UTableCell>
          <UTableCell align="center">{iLocaleOption?.value}</UTableCell>
          <UTableCell align="center">
            <ActionLinks item={iLocaleOption} handleDelete={() => null} permission={permissions} />
          </UTableCell>
        </TableRow>
      ))}
    </>
  );
};

export default I18nLocaleOptions;
