// prettier-ignore
import { IconButton, TableRow } from '@mui/material';
import { ActionLinks } from 'src/components/action-links';
import { useEffect, useState } from 'react';
import { I18nLocaleService } from '../../i18n-local/i18n-locale-service';
import { useAccess } from 'src/layouts/acl';
import { Link } from 'react-router-dom';
import AddIcon from '@mui/icons-material/Add';
import { UTableCell } from 'src/components/u-data-table/component/styled';
import UDataTable from 'src/components/u-data-table';
import { HeadCell } from 'src/shared/models/u-data-table.model';

const I18nLocaleOptionTable = () => {
  const ilocaleService = new I18nLocaleService();

  const [iLocaleList, setILocaleList] = useState<any[]>([]);

  useEffect(() => {
    const callService = async () => {
      const res = await ilocaleService.get();
      setILocaleList(res?.data?.data as any[]);
    };

    callService();
  }, []);

  const headCells: HeadCell[] = [
    {
      id: 'sn',
      numeric: true,
      disablePadding: true,
      label: 'SN',
    },
    {
      id: 'key',
      numeric: true,
      disablePadding: false,
      label: 'Key',
    },
    {
      id: 'title',
      numeric: true,
      disablePadding: false,
      label: 'Title',
    },
    {
      id: 'lang_key',
      numeric: true,
      disablePadding: false,
      label: 'Lang Key',
    },
    {
      id: 'value',
      numeric: true,
      disablePadding: false,
      label: 'Value',
    },
    {
      id: 'action',
      numeric: true,
      disablePadding: false,
      label: 'Action',
    },
  ];

  const { acl } = useAccess();

  return (
    <UDataTable title="I18Locale List" headerCells={headCells} tableData={[]}>
      {iLocaleList?.map((iLocale, index) => (
        <TableRow key={iLocale.id}>
          <UTableCell align="center">{index + 1}</UTableCell>
          <UTableCell align="center">{iLocale?.key}</UTableCell>
          <UTableCell>{iLocale?.title}</UTableCell>
          <UTableCell align="center">{iLocale?.lang_key}</UTableCell>
          <UTableCell align="center">{iLocale?.value}</UTableCell>
          <UTableCell align="center">
            <ActionLinks item={iLocale} handleDelete={() => null}>
              {acl?.can_add ? (
                <Link to={`./create?parent_locale=${iLocale.id}`}>
                  <IconButton>
                    <AddIcon color="success" />
                  </IconButton>
                </Link>
              ) : null}
            </ActionLinks>
          </UTableCell>
        </TableRow>
      ))}
    </UDataTable>
  );
};

export default I18nLocaleOptionTable;
