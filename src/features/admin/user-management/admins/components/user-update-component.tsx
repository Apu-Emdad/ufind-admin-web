import { Grid, Box, Typography, TextField, Button } from '@mui/material';
import { useForm, SubmitHandler, Controller } from 'react-hook-form';
import { AdminTitle, AdminTitleContainer } from 'src/components/admin-title-box';
import { FormGridItem } from 'src/components/form-grid-item/form-grid-item';
import { User } from 'src/shared/models/user.model';
import { AdminUserService } from '..';
import { useSelector } from 'react-redux';
import { RootState } from 'src/redux';
import { RoleMenu } from 'src/shared/models/role.model';
import { useParams } from 'react-router';
import { useEffect, useState } from 'react';
import Loader from 'src/components/loader/loader';
import { SelectWrapper, Select } from 'src/components/select';
import { useNavigateToACL } from 'src/hooks/use-navigate-to-acl';

const UserUpdateComponent = () => {
  const [content, setContent] = useState<User>({} as User);
  const id = Number(useParams().id);
  const roles = useSelector((state: RootState) => state.roles.list) as RoleMenu[];
  const { control, register, handleSubmit, reset } = useForm<User>();
  const navigateToACL = useNavigateToACL();

  const getUser = async (id: number) => {
    const response = await AdminUserService.findOne(id);
    const response_data = (await response.data.data) as User;
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...user } = response_data as User;
    reset(user);
    setContent(user as User);
  };

  useEffect(() => {
    if (id) {
      getUser(id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  /* ++++ Implementing React-Hook-Form starts ++++ */
  const onSubmit: SubmitHandler<User> = async (data) => {
    const payload = { ...data, role_id: Number(data.role_id), is_active: true, is_deleted: false };

    const response = content.id ? await AdminUserService.update(id, payload) : await AdminUserService.create(payload);
    if (response.config?.method?.toUpperCase() === 'PUT' || response.config?.method?.toUpperCase() === 'POST') {
      reset();
      navigateToACL();
    }
  };
  /* ---- Implementing React-Hook-Form ends ---- */

  if (id && !content.id) {
    return <Loader />;
  }

  return (
    <Grid container spacing={2}>
      <Grid item md={8} xs={12}>
        <Box>
          <AdminTitleContainer>
            <AdminTitle variant="h5">{id ? 'Edit' : 'Create'} USER </AdminTitle>
          </AdminTitleContainer>
          {/*++++ Inputs start ++++*/}
          <form action="" onSubmit={handleSubmit(onSubmit)}>
            <Box sx={{ p: 2, backgroundColor: '#fafafa' }}>
              {/* ++++ user name Starts ++++ */}
              <Grid container sx={{ my: 1 }}>
                <FormGridItem item xs={4}>
                  <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                    User name
                  </Typography>
                </FormGridItem>
                <Grid item xs={8}>
                  <TextField
                    label="User Name"
                    variant="outlined"
                    sx={{ width: '100%' }}
                    disabled={id ? true : false}
                    required
                    {...register('username')}
                  />
                </Grid>
              </Grid>
              {/* ---- user name ends ---- */}
              {/* ++++ First name Starts ++++ */}
              <Grid container sx={{ my: 1 }}>
                <FormGridItem item xs={4}>
                  <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                    First Name
                  </Typography>
                </FormGridItem>
                <Grid item xs={8}>
                  <TextField
                    label="First Name"
                    variant="outlined"
                    sx={{ width: '100%' }}
                    required
                    {...register('first_name')}
                  />
                </Grid>
              </Grid>
              {/* ---- First name ends ---- */}
              {/* ++++ Last name Starts ++++ */}
              <Grid container sx={{ my: 1 }}>
                <FormGridItem item xs={4}>
                  <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                    Last Name
                  </Typography>
                </FormGridItem>
                <Grid item xs={8}>
                  <TextField
                    label="Last Name"
                    variant="outlined"
                    sx={{ width: '100%' }}
                    required
                    {...register('last_name')}
                  />
                </Grid>
              </Grid>
              {/* ---- Last name ends ---- */}
              {/* ++++ email Starts ++++ */}
              <Grid container sx={{ my: 1 }}>
                <FormGridItem item xs={4}>
                  <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                    Email
                  </Typography>
                </FormGridItem>
                <Grid item xs={8}>
                  <TextField
                    label="email"
                    type="email"
                    variant="outlined"
                    sx={{ width: '100%' }}
                    required
                    {...register('email')}
                  />
                </Grid>
              </Grid>
              {/* ---- email ends ---- */}
              {/* ++++ password Starts ++++ */}
              <Grid container sx={{ my: 1 }}>
                <FormGridItem item xs={4}>
                  <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                    Password
                  </Typography>
                </FormGridItem>
                <Grid item xs={8}>
                  <TextField
                    label="Password"
                    type="password"
                    variant="outlined"
                    sx={{ width: '100%' }}
                    {...register('password')}
                    required
                  />
                </Grid>
              </Grid>
              {/* ---- password ends ---- */}
              {/* ++++ image Starts ++++ */}
              <Grid container sx={{ my: 1 }}>
                <FormGridItem item xs={4}>
                  <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                    Image
                  </Typography>
                </FormGridItem>
                <Grid item xs={8}>
                  <TextField
                    label="image url"
                    variant="outlined"
                    sx={{ width: '100%' }}
                    {...register('image_url')}
                    type="url"
                  />
                </Grid>
              </Grid>
              {/* ---- image ends ---- */}

              {/* ++++ roles Starts ++++ */}
              <Grid container sx={{ my: 1 }}>
                <FormGridItem item xs={4}>
                  <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                    roles
                  </Typography>
                </FormGridItem>
                <Grid item xs={8}>
                  <SelectWrapper>
                    <Controller
                      control={control}
                      name="role_id"
                      render={({ field: { onChange, value } }) => (
                        <Select
                          needsTranslation={true}
                          value={value}
                          onChange={onChange}
                          label={'Role'}
                          id="role_id-label"
                          listItems={roles}
                        />
                      )}
                    />
                  </SelectWrapper>
                </Grid>
              </Grid>
              {/* ---- roles ends ---- */}
              {/* Save Button Starts */}
              <Box sx={{ display: 'flex', justifyContent: 'flex-start' }}>
                <Button type="submit" variant="contained">
                  Save
                </Button>
              </Box>
              {/* Save Button Ends */}
            </Box>
          </form>
          {/*---- Inputs end ----*/}
        </Box>
      </Grid>
    </Grid>
  );
};

export default UserUpdateComponent;
