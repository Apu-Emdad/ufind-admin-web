import { Grid, Box, Typography, TextField, Button } from '@mui/material';
import { useForm, SubmitHandler, Controller } from 'react-hook-form';
import { AdminTitle, AdminTitleContainer } from 'src/components/admin-title-box';
import { FormGridItem } from 'src/components/form-grid-item/form-grid-item';
import { District } from 'src/shared/models/district.model';
import { Select, SelectWrapper } from 'src/components/select';
import { AdminDistrictService } from '..';
import { AdminCommonService as CommonService } from 'src/shared/services/common-service';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from 'src/redux';
import Loader from 'src/components/loader/loader';
import { Province } from 'src/shared/models/province.model';

const DistrictUpdateComponent = () => {
  const [provinces, setProvinces] = useState<Province[]>([]);
  const [_content, setContent] = useState<District>({} as District);
  const id = Number(useParams().id);
  const loading = useSelector((state: RootState) => state.global.loading);
  const navigate = useNavigate();
  const { control, register, handleSubmit, reset } = useForm<District>();

  const getProvinces = async () => {
    const response = await CommonService.province();
    setProvinces(response.data.data as District[]);
  };

  const getDistrict = async (id: number) => {
    const response = await AdminDistrictService.findOne(id);
    const response_data = response.data.data as District;
    reset(response_data);
    setContent(response_data);
  };

  useEffect(() => {
    getProvinces();
    if (id) {
      getDistrict(id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ++++ Implementing React-Hook-Form starts ++++ */
  const onSubmit: SubmitHandler<District> = async (data) => {
    const payload = { ...data, attribute: {}, is_active: true, is_deleted: false };
    let response: any = {};
    if (id) {
      response = await AdminDistrictService.updateOne(id, payload);
    } else {
      response = await AdminDistrictService.create(payload);
    }
    if (response.status === 201) {
      navigate('/admin/setting/geo-district');
      reset();
    }
  };
  /* ---- Implementing React-Hook-Form ends ---- */

  if (loading) {
    return <Loader />;
  }
  return (
    <Grid container spacing={2}>
      <Grid item md={8} xs={12}>
        <Box>
          <AdminTitleContainer>
            <AdminTitle variant="h5">{id ? 'Edit' : 'Create'} District</AdminTitle>
          </AdminTitleContainer>
          {/*++++ Inputs start ++++*/}
          <form action="" onSubmit={handleSubmit(onSubmit)}>
            <Box sx={{ p: 2, backgroundColor: '#fafafa' }}>
              {/* ++++ Title Starts ++++ */}
              <Grid container sx={{ my: 1 }}>
                <FormGridItem item xs={4}>
                  <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                    Name
                  </Typography>
                </FormGridItem>
                <Grid item xs={8}>
                  <TextField variant="outlined" sx={{ width: '100%' }} required {...register('name')} />
                </Grid>
              </Grid>
              {/* ---- Title ends ---- */}
              {/* ++++ Longitude Starts ++++ */}
              <Grid container sx={{ my: 1 }}>
                <FormGridItem item xs={4}>
                  <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                    Longitude
                  </Typography>
                </FormGridItem>
                <Grid item xs={8}>
                  <TextField variant="outlined" sx={{ width: '100%' }} {...register('longitude')} />
                </Grid>
              </Grid>
              {/* ---- Longitude ends ---- */}
              {/* ++++ Latitude Starts ++++ */}
              <Grid container sx={{ my: 1 }}>
                <FormGridItem item xs={4}>
                  <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                    Latitude
                  </Typography>
                </FormGridItem>
                <Grid item xs={8}>
                  <TextField variant="outlined" sx={{ width: '100%' }} {...register('latitude')} />
                </Grid>
              </Grid>
              {/* ---- Latitude ends ---- */}
              {/* ++++ Province Starts ++++ */}
              <Grid container sx={{ my: 1 }}>
                <FormGridItem item xs={4}>
                  <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                    Province
                  </Typography>
                </FormGridItem>
                <Grid item xs={12}>
                  <SelectWrapper>
                    <Controller
                      control={control}
                      name="geo_province_id"
                      render={({ field: { onChange, value } }) => (
                        <Select
                          needsTranslation={true}
                          value={value}
                          onChange={onChange}
                          label={'Province'}
                          id="geo_province_id-label"
                          listItems={provinces}
                        />
                      )}
                    />
                  </SelectWrapper>
                </Grid>
              </Grid>
              {/* ---- Category ends ---- */}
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

export default DistrictUpdateComponent;
