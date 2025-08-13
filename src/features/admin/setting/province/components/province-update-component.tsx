import { Grid, Typography, Container, Alert } from '@mui/material';
import { useForm, SubmitHandler } from 'react-hook-form';
import { Province } from 'src/shared/models/province.model';
import { AdminProvinceService } from '..';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from 'src/redux';
import Loader from 'src/components/loader/loader';
import React from 'react';
import {
  UCreateContainerCard,
  UCreateContainerHeaderContent,
  UCreateContainerHeaderContentParent,
  UCreateFieldSection,
  UCreateInputField,
  UCreateSaveBtn,
} from 'src/components/u-commons';
import { ResourceURLList } from 'src/utils/resource-url-list';
import { BackButton } from 'src/components/back-button';

const ProvinceUpdateComponent = () => {
  const [_content, setContent] = useState<Province>({} as Province);
  const id = Number(useParams().id);
  const loading = useSelector((state: RootState) => state.global.loading);
  const navigate = useNavigate();
  const {
    control: _,
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Province>();

  const getProvince = async (id: number) => {
    const response = await AdminProvinceService.findOne(id);
    const response_data = response.data.data as Province;
    reset(response_data);
    setContent(response_data);
  };

  useEffect(() => {
    if (id) {
      getProvince(id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ++++ Implementing React-Hook-Form starts ++++ */
  const onSubmit: SubmitHandler<Province> = async (data) => {
    const payload = { ...data, attribute: {}, is_active: true, is_deleted: false };
    let response: any = {};
    if (id) {
      response = await AdminProvinceService.updateOne(id, payload);
    } else {
      response = await AdminProvinceService.create(payload);
    }
    if (response.status === 201) {
      navigate(`/admin/${ResourceURLList.settings.province}`);
      reset();
    }
  };
  /* ---- Implementing React-Hook-Form ends ---- */

  if (loading) {
    return <Loader />;
  }
  return (
    <>
      <Container>
        <Grid container>
          <Grid item md={12}>
            <React.Fragment>
              <UCreateContainerHeaderContentParent>
                <UCreateContainerHeaderContent>
                  <BackButton URL={`/admin/${ResourceURLList.settings.province}`} />
                </UCreateContainerHeaderContent>

                <UCreateContainerHeaderContent>
                  <Typography variant="h2">Province</Typography>
                  <Typography variant="h4">Create New || Update</Typography>
                </UCreateContainerHeaderContent>
              </UCreateContainerHeaderContentParent>

              <UCreateContainerCard>
                <Grid container spacing={2} sx={{ rowGap: '10px' }}>
                  <Grid item md={6}>
                    <UCreateFieldSection>
                      <label htmlFor="">Title</label>
                      <UCreateInputField
                        placeholder="sinhala"
                        variant="outlined"
                        sx={{ width: '100%' }}
                        {...register('name', { required: 'name is required' })}
                      />

                      {errors.name && <Alert severity="error">{errors.name.message}</Alert>}
                    </UCreateFieldSection>
                  </Grid>

                  <Grid item md={6}>
                    <UCreateFieldSection>
                      <label htmlFor="">Longitude</label>
                      <UCreateInputField
                        placeholder="key"
                        variant="outlined"
                        sx={{ width: '100%' }}
                        {...register('longitude', { required: 'longitude is required' })}
                      />

                      {errors.longitude && <Alert severity="error">{errors.longitude.message}</Alert>}
                    </UCreateFieldSection>
                  </Grid>

                  <Grid item md={6}>
                    <UCreateFieldSection>
                      <label htmlFor="">Latitude</label>
                      <UCreateInputField
                        placeholder="key"
                        variant="outlined"
                        sx={{ width: '100%' }}
                        {...register('latitude', { required: 'latitude is required' })}
                      />

                      {errors.latitude && <Alert severity="error">{errors.latitude.message}</Alert>}
                    </UCreateFieldSection>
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

export default ProvinceUpdateComponent;
