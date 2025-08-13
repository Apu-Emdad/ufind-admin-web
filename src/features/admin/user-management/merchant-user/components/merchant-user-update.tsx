import React, { useEffect, useState } from 'react';
import { Alert, Container, Grid, Snackbar, Typography } from '@mui/material';
import {
  UCreateContainerCard,
  UCreateContainerHeader,
  UCreateContainerHeaderContent,
  UCreateInputField,
  UCreateSaveBtn,
} from 'src/components/u-commons';
import { UFormInputFieldSection } from 'src/login/components/login-form';
import { SubmitHandler, useForm } from 'react-hook-form';
import { MerchantUserService } from '../merchant-user-service';
import { useParams } from 'react-router-dom';
import { useNavigateToACL } from 'src/hooks/use-navigate-to-acl';

interface IFormInput {
  username: string;
  first_name: string;
  last_name: string;
  email: string;
  image_url: string;
  password: string;
  confirm_password: string;
}

const MerchantUserUpdate = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset,
  } = useForm<IFormInput>();
  const navigateToACL = useNavigateToACL();
  const { id } = useParams();
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const handleSnackbarClose = () => {
    setOpenSnackbar(false);
  };
  const password = watch('password');
  const merchantUserService = new MerchantUserService();

  const onSubmit: SubmitHandler<IFormInput> = async (data) => {
    const updatedData = {
      ...data,
      is_active: true,
      is_deleted: false,
      lang_Key: 'en',
    };

    const res = await merchantUserService.create(updatedData);
    reset();
    if (res.data.statusCode === 201) {
      setOpenSnackbar(true);
      callFindMerchantUser();
      navigateToACL();
      setTimeout(() => {
        setOpenSnackbar(false);
      }, 3000);
    }
  };

  const callFindMerchantUser = async () => {
    const res = await merchantUserService.findOne(Number(id));
    const merchantData: any = res.data.data;
    reset({ ...merchantData, password: '' });
  };

  useEffect(() => {
    if (id) {
      callFindMerchantUser();
    }
  }, [id]);

  return (
    <>
      <Snackbar
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        open={openSnackbar}
        autoHideDuration={6000}
        onClose={handleSnackbarClose}
      >
        <Alert onClose={handleSnackbarClose} severity="success" variant="filled" sx={{ width: '100%' }}>
          Merchant User Created Succesfully
        </Alert>
      </Snackbar>
      <Container maxWidth="xl">
        <Grid container>
          <Grid item md={12}>
            <React.Fragment>
              <UCreateContainerHeader>
                <UCreateContainerHeaderContent>
                  <Typography variant="h2">Merchant User</Typography>
                  <Typography variant="h4">Update</Typography>
                </UCreateContainerHeaderContent>
              </UCreateContainerHeader>

              <UCreateContainerCard>
                <Grid container spacing={2}>
                  <Grid item md={6}>
                    <UFormInputFieldSection>
                      <label htmlFor="">User Name</label>
                      <UCreateInputField
                        placeholder="name@savethechildren.org"
                        variant="outlined"
                        sx={{ width: '100%' }}
                        {...register('username', { required: 'username is required' })}
                      />

                      {errors.username && <Alert severity="error">{errors.username.message}</Alert>}
                    </UFormInputFieldSection>
                  </Grid>
                  <Grid item md={6}>
                    <UFormInputFieldSection>
                      <label htmlFor="">First Name</label>
                      <UCreateInputField
                        placeholder="name@savethechildren.org"
                        variant="outlined"
                        sx={{ width: '100%' }}
                        {...register('first_name', { required: 'first name is required' })}
                      />

                      {errors.first_name && <Alert severity="error">{errors.first_name.message}</Alert>}
                    </UFormInputFieldSection>
                  </Grid>

                  <Grid item md={6}>
                    <UFormInputFieldSection>
                      <label htmlFor="">Last Name</label>
                      <UCreateInputField
                        placeholder="name@savethechildren.org"
                        variant="outlined"
                        sx={{ width: '100%' }}
                        {...register('last_name', { required: 'last name is required' })}
                      />

                      {errors.last_name && <Alert severity="error">{errors.last_name.message}</Alert>}
                    </UFormInputFieldSection>
                  </Grid>

                  <Grid item md={6}>
                    <UFormInputFieldSection>
                      <label htmlFor="">Email</label>
                      <UCreateInputField
                        placeholder="name@savethechildren.org"
                        variant="outlined"
                        sx={{ width: '100%' }}
                        {...register('email', {
                          required: 'email is required',
                          pattern: {
                            value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                            message: 'Invalid email address',
                          },
                        })}
                      />

                      {errors.email && <Alert severity="error">{errors.email.message}</Alert>}
                    </UFormInputFieldSection>
                  </Grid>

                  <Grid item md={6}>
                    <UFormInputFieldSection>
                      <label htmlFor="">Image URL</label>
                      <UCreateInputField
                        placeholder="https://img-url"
                        variant="outlined"
                        sx={{ width: '100%' }}
                        {...register('image_url')}
                      />
                    </UFormInputFieldSection>
                  </Grid>

                  <Grid item md={6}>
                    <UFormInputFieldSection>
                      <label htmlFor="">Password</label>
                      <UCreateInputField
                        placeholder="******"
                        variant="outlined"
                        type="password"
                        sx={{ width: '100%' }}
                        {...register('password')}
                      />

                      {errors.password && <Alert severity="error">{errors.password.message}</Alert>}
                    </UFormInputFieldSection>
                  </Grid>

                  <Grid item md={6}>
                    <UFormInputFieldSection>
                      <label htmlFor="">Confirm Password</label>
                      <UCreateInputField
                        placeholder="******"
                        variant="outlined"
                        type="password"
                        sx={{ width: '100%' }}
                        {...register('confirm_password', {
                          validate: (value) => value === password || 'Passwords do no match',
                        })}
                      />

                      {errors.confirm_password && <Alert severity="error">{errors.confirm_password.message}</Alert>}
                    </UFormInputFieldSection>
                  </Grid>
                </Grid>

                <Grid container spacing={2} sx={{ justifyContent: 'flex-end', marginTop: '20px' }}>
                  <Grid item md={3}>
                    <UCreateSaveBtn onClick={handleSubmit(onSubmit)} sx={{ mr: 1 }} fullWidth>
                      Update
                    </UCreateSaveBtn>
                  </Grid>
                </Grid>
              </UCreateContainerCard>
            </React.Fragment>
          </Grid>
        </Grid>
      </Container>
    </>
  );
};

export default MerchantUserUpdate;
