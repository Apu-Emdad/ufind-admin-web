// prettier-ignore
import { TableRow } from '@mui/material';
import { ActionLinks } from 'src/components/action-links';
import { useContext } from 'react';
import { UDataTableContext } from 'src/components/u-data-table';
import { MerchantUser } from 'src/shared/models/merchant-user.model';
import { useAccess } from 'src/layouts/acl';
import { handleOnClick } from 'src/utils/handler';
import { MerchantUserService } from '../merchant-user-service';
import { UTableCell } from 'src/components/u-data-table/component/styled';

const MerchantUserTable = ({ getUserList }: any) => {
  const { rows } = useContext(UDataTableContext);
  const { acl } = useAccess();

  const AdminMerchantService = new MerchantUserService();

  const handleDelete = async (id: number) => {
    await handleOnClick(
      () => AdminMerchantService.delete(id),
      () => Promise.resolve(getUserList()),
    );
  };

  const handlePublish = async (id: number, item: MerchantUser) => {
    const updatedItem = { is_active: !item.is_active };
    await handleOnClick(
      () => AdminMerchantService.update(id, updatedItem),
      () => Promise.resolve(getUserList()),
    );
  };

  return (
    <>
      {rows?.map((iLocale: MerchantUser, index: number) => (
        <TableRow key={iLocale.id}>
          <UTableCell align="center">{index + 1}</UTableCell>
          <UTableCell align="center">{iLocale?.username}</UTableCell>
          <UTableCell>{iLocale?.first_name}</UTableCell>
          <UTableCell>{iLocale?.last_name}</UTableCell>
          <UTableCell align="center">{iLocale?.email}</UTableCell>
          <UTableCell align="center">
            <img src={iLocale?.image_url} alt="" />
          </UTableCell>
          <UTableCell align="center">
            <ActionLinks item={iLocale} permission={acl} handleDelete={handleDelete} handlePublish={handlePublish} />
          </UTableCell>
        </TableRow>
      ))}
    </>
  );
};

export default MerchantUserTable;
