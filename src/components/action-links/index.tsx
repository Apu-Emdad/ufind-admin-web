import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { IconButton } from '@mui/material';
import { CheckBoxOutlineBlank, CheckBoxOutlined, Delete } from '@mui/icons-material';
import EditIcon from '@mui/icons-material/Edit';
import { ShouldShowHOC } from '../should-show-hoc';
import { PERMISSION_TYPES } from 'src/constants/permission-types';
import styled from '@emotion/styled';
import { DeleteModal } from '../modal';

export function ActionLinks({
  item,
  handlePublish,
  handleDelete,
  editParamKey = null,
  children,
  permission = {},
  queryParams = '',
}: any) {
  const [open, setOpen] = useState<boolean>(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const confirmDelete = () => {
    handleDelete(item.id);
    handleClose();
  };

  const EditLink: React.ComponentType | null = () =>
    ShouldShowHOC(
      () => (
        <Link
          to={
            editParamKey !== null
              ? `${permission?.router_link}/edit/${item[`${editParamKey}`]}${queryParams}`
              : `${permission?.router_link}/edit/${item?.id}`
          }
        >
          <IconButton>
            <EditIcon color="secondary" />
          </IconButton>
        </Link>
      ),
      PERMISSION_TYPES.can_edit,
      permission,
    );

  const DeleteLink: React.ComponentType | null = () =>
    ShouldShowHOC(
      () => (
        <>
          <IconButton onClick={handleOpen}>
            <Delete color="error" />
          </IconButton>
          <DeleteModal open={open} handleClose={handleClose} confirmDelete={confirmDelete} name={item?.name} />
        </>
      ),
      PERMISSION_TYPES.can_delete,
      permission,
    );

  const PublishLink: React.ComponentType | null = () =>
    ShouldShowHOC(
      () => (
        <IconButton onClick={() => handlePublish(item.id, item)}>
          {item?.is_active ? <CheckBoxOutlined color="success" /> : <CheckBoxOutlineBlank color="success" />}
        </IconButton>
      ),
      PERMISSION_TYPES.can_publish,
      permission,
    );

  return (
    <ActionLinksSection>
      {children}
      <PublishLink />
      <EditLink />
      <DeleteLink />
    </ActionLinksSection>
  );
}

const ActionLinksSection = styled('div')`
  display: flex;
  column-gap: 8px;
  justify-content: center;
  align-items: flex-start;
  background: transparent;
`;
