import { Box, TextField, Typography, Button } from '@mui/material';
import { CheckCircleOutline, Cancel } from '@mui/icons-material';
import { useForm, SubmitHandler } from 'react-hook-form';
import { AdminTitle, AdminTitleContainer } from 'src/components/admin-title-box';
import { Role } from 'src/shared/models/role.model';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from 'src/redux';
import { useEffect, useState } from 'react';
import { roleActions } from 'src/redux/store/roles/roles-actions';
import { useNavigateToACL } from 'src/hooks/use-navigate-to-acl';
import { useParams } from 'react-router-dom';
import { clearForm } from 'src/utils/clear-form';
import { UpdateModal } from 'src/components/modal';

const RoleUpdateComponent = () => {
  const id = Number(useParams().id);
  const { register, handleSubmit, reset, getValues } = useForm<Role>();
  const roleList = useSelector((state: RootState) => state.roles.list);
  const role = roleList.find((p: any) => p.id === id) as Role;
  const dispatch = useDispatch<AppDispatch>();
  const navigateToACL = useNavigateToACL();
  const [open, setOpen] = useState<boolean>(false);
  // const handleOpen = () => setOpen(true);

  const handleClose = () => {
    setOpen(false);
    navigateToACL();
  };

  useEffect(() => {
    if (id && role?.id) {
      setOpen(true);
      reset(role);
    } else {
      clearForm<Role>(reset, getValues);
    }
  }, [getValues, id, role, reset]);

  /* ++++ Implementing React-Hook-Form starts ++++ */
  const onSubmit: SubmitHandler<Role> = async (data) => {
    const payload = { ...data, menus: id ? role.menus : '', is_active: true, is_deleted: false };
    let response;
    if (id) {
      response = await dispatch(roleActions.update(id, payload));
    } else {
      response = await dispatch(roleActions.create(payload));
    }
    if (response.meta.requestStatus === 'fulfilled') {
      if (id) {
        handleClose();
      }
      reset();
    }
  };
  /* ---- Implementing React-Hook-Form ends ---- */

  const handleCancel = () => {
    reset();
    if (id) {
      handleClose();
    }
  };

  const RoleUpdateForm = () => (
    <Box width="100%">
      <AdminTitleContainer>
        <AdminTitle variant="h5">{id ? 'edit' : 'create'} Role</AdminTitle>
      </AdminTitleContainer>
      {/* ++++ Inputs Start ++++ */}
      <form action="" onSubmit={handleSubmit(onSubmit)}>
        <Box sx={{ p: 2, backgroundColor: '#fafafa' }}>
          {/* ++++ Name Input Starts ++++ */}
          <Box>
            <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
              Name
            </Typography>
            <TextField variant="outlined" fullWidth {...register('name')} />
          </Box>
          {/* ---- Name Input Ends ---- */}
          {/* ++++ Submit and Cancel Starts ++++ */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'flex-end',
              gap: '1rem',
              p: 1,
            }}
          >
            <Button type="submit" variant="contained" startIcon={<CheckCircleOutline />}>
              Submit
            </Button>
            <Button variant="contained" color="error" startIcon={<Cancel />} onClick={handleCancel}>
              Cancel
            </Button>
          </Box>
          {/* ---- Submit and Cancel End ---- */}
        </Box>
      </form>
      {/* ---- Inputs End ---- */}
    </Box>
  );

  return id ? (
    <UpdateModal open={open} handleClose={handleClose}>
      <RoleUpdateForm />
    </UpdateModal>
  ) : (
    <RoleUpdateForm />
  );
};

export default RoleUpdateComponent;
