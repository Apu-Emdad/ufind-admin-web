import React from 'react';
import { Alert, Container, Grid, Typography } from '@mui/material';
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
import { MerchantUser } from 'src/shared/models/merchant-user.model';
import { useNavigateToACL } from 'src/hooks/use-navigate-to-acl';

const MerchantUserCreate = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset,
  } = useForm<MerchantUser>();
  const navigateToACL = useNavigateToACL();
  const password = watch('password');
  const merchantUserService = new MerchantUserService();

  const onSubmit: SubmitHandler<MerchantUser> = async (data) => {
    const updatedData = {
      ...data,
      is_active: true,
      is_deleted: false,
      lang_Key: 'en',
    };

    const res = await merchantUserService.create(updatedData);
    reset();
    if (res.data.statusCode === 201) {
      navigateToACL();
    }
  };

  return (
    <>
      <Container maxWidth="xl">
        <Grid container>
          <Grid item md={12}>
            <React.Fragment>
              <UCreateContainerHeader>
                <UCreateContainerHeaderContent>
                  <Typography variant="h2">Merchant User</Typography>
                  <Typography variant="h4">Create New</Typography>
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
                        placeholder="name@savethechildren.org"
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
                        {...register('password', { required: 'Password is required' })}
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
                          required: true,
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
                      Save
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

export default MerchantUserCreate;
