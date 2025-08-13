import { Box, TextField, Typography, Button } from '@mui/material';
import { CheckCircleOutline, Cancel } from '@mui/icons-material';
import { useForm, SubmitHandler } from 'react-hook-form';
import { AdminTitle, AdminTitleContainer } from 'src/components/admin-title-box';
import { Permission } from 'src/shared/models/permission.model';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from 'src/redux';
import { permissionTypeActions } from 'src/redux/store/permission-types/permission-type-actions';
import { useParams } from 'react-router-dom';
import { clearForm } from 'src/utils/clear-form';
import { useNavigateToACL } from 'src/hooks/use-navigate-to-acl';
import { UpdateModal } from 'src/components/modal';

const PermissionUpdateComponent = () => {
  const id = Number(useParams().id);
  const { register, handleSubmit, reset, getValues } = useForm<Permission>();
  const permissionList = useSelector((state: RootState) => state.permissionTypes.list);
  const permission = permissionList.find((p: any) => p.id === id) as Permission;
  const dispatch = useDispatch<AppDispatch>();
  const navigateToACL = useNavigateToACL();
  const [open, setOpen] = useState<boolean>(false);
  // const handleOpen = () => setOpen(true);

  const handleClose = () => {
    setOpen(false);
    navigateToACL();
  };

  useEffect(() => {
    if (id && permission?.id) {
      setOpen(true);
      reset(permission);
    } else {
      clearForm<Permission>(reset, getValues);
    }
  }, [getValues, id, permission, reset]);

  /* ++++ Implementing React-Hook-Form starts ++++ */

  const onSubmit: SubmitHandler<Permission> = async (data) => {
    const payload = { ...data };
    let response: any = {};
    if (id) {
      response = await dispatch(permissionTypeActions.update(id, payload));
    } else {
      response = await dispatch(permissionTypeActions.create(payload));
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

  const PermissionUpdateForm = () => (
    <Box width="100%">
      <AdminTitleContainer>
        <AdminTitle variant="h5">{id ? 'edit' : 'create'} Permission</AdminTitle>
      </AdminTitleContainer>
      {/* ++++ Inputs Start ++++ */}
      <form action="" onSubmit={handleSubmit(onSubmit)}>
        <Box sx={{ p: 2, backgroundColor: '#fafafa' }}>
          {/* ++++ Name Input Starts ++++ */}
          <Box>
            <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
              Name
            </Typography>
            <TextField variant="outlined" fullWidth {...register('name')} required />
          </Box>
          {/* ---- Name Input Ends ---- */}
          {/* ++++ Order by Input Starts ++++ */}
          <Box>
            <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
              Key
            </Typography>
            <TextField variant="outlined" fullWidth {...register('key')} required />
          </Box>
          {/* ---- Order by Input Ends ---- */}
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
      <PermissionUpdateForm />
    </UpdateModal>
  ) : (
    <PermissionUpdateForm />
  );
};

export default PermissionUpdateComponent;
