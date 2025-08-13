// prettier-ignore
import { TableRow } from '@mui/material';
import { ActionLinks } from 'src/components/action-links';
import { useContext } from 'react';
import { UDataTableContext } from 'src/components/u-data-table';
import { UTableCell } from 'src/components/u-data-table/component/styled';

const I18nLocaleTable = () => {
  const { rows } = useContext(UDataTableContext);

  return (
    <>
      {rows?.map((iLocale: any, index: number) => (
        <TableRow key={iLocale.id}>
          <UTableCell align="center">{index + 1}</UTableCell>
          <UTableCell align="center">{iLocale?.key}</UTableCell>
          <UTableCell>{iLocale?.title}</UTableCell>
          <UTableCell align="center">{iLocale?.lang_key}</UTableCell>
          <UTableCell align="center">
            <ActionLinks
              item={iLocale}
              handleDelete={() => null}
              editParamKey="key"
              queryParams={`?lang_key=${iLocale?.lang_key}`}
            />
          </UTableCell>
        </TableRow>
      ))}
    </>
  );
};

export default I18nLocaleTable;
