import { Grid, Box, Typography, TextField, Button } from '@mui/material';
import { useForm, SubmitHandler, Controller } from 'react-hook-form';
import { AdminTitle, AdminTitleContainer } from 'src/components/admin-title-box';
import { FormGridItem } from 'src/components/form-grid-item/form-grid-item';
import { DsDivision } from 'src/shared/models/ds-division.model';
import { Select, SelectWrapper } from 'src/components/select';
import { AdminDsDivisionService } from '..';
import { AdminCommonService as CommonService } from 'src/shared/services/common-service';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from 'src/redux';
import Loader from 'src/components/loader/loader';
import { Province } from 'src/shared/models/province.model';
import { District } from 'src/shared/models/district.model';

const DsDivisionUpdateComponent = () => {
  const [provinces, setProvinces] = useState<Province[]>([]);
  const [districts, setDistricts] = useState<District[]>([]);
  const [_content, setContent] = useState<DsDivision>({} as DsDivision);
  const id = Number(useParams().id);
  const loading = useSelector((state: RootState) => state.global.loading);
  const navigate = useNavigate();
  const { control, register, handleSubmit, reset, watch } = useForm<DsDivision>();

  const getProvinces = async () => {
    try {
      const response = await CommonService.province();
      setProvinces(response?.data?.data as Province[]);
    } catch (error) {
      console.error('Error fetching provinces:', error);
    }
  };

  const getDistricts = async (provinceId: number) => {
    try {
      const response = await CommonService.district(provinceId);
      setDistricts(response?.data?.data as District[]);
    } catch (error) {
      console.error('Error fetching districts:', error);
    }
  };

  const getDsDivision = async (id: number) => {
    try {
      const response = await AdminDsDivisionService.findOne(id);
      const response_data = response?.data?.data as DsDivision;
      reset(response_data);
      setContent(response_data);
      if (response_data?.geo_province_id) {
        getDistricts(response_data?.geo_province_id);
      }
    } catch (error) {
      console.error('Error fetching DS Division:', error);
    }
  };

  useEffect(() => {
    getProvinces();
    if (id) {
      getDsDivision(id);
    }
  }, [id]);

  const selectedProvince = watch('geo_province_id');

  useEffect(() => {
    if (selectedProvince) {
      getDistricts(selectedProvince);
    }
  }, [selectedProvince]);

  const onSubmit: SubmitHandler<DsDivision> = async (data) => {
    const payload = { ...data, attribute: {}, is_active: true, is_deleted: false };
    try {
      let response: any = {};
      if (id) {
        response = await AdminDsDivisionService.updateOne(id, payload);
      } else {
        response = await AdminDsDivisionService.create(payload);
      }
      if (response.status === 201) {
        navigate('/admin/setting/geo-ds-division');
        reset();
      }
    } catch (error) {
      console.error('Error saving DS Division:', error);
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <Grid container spacing={2}>
      <Grid item md={8} xs={12}>
        <Box>
          <AdminTitleContainer>
            <AdminTitle variant="h5">{id ? 'Edit' : 'Create'} DIVISION</AdminTitle>
          </AdminTitleContainer>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Box sx={{ p: 2, backgroundColor: '#fafafa' }}>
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
              <Grid container sx={{ my: 1 }}>
                <FormGridItem item xs={4}>
                  <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                    District
                  </Typography>
                </FormGridItem>
                <Grid item xs={12}>
                  <SelectWrapper>
                    <Controller
                      control={control}
                      name="geo_district_id"
                      render={({ field: { onChange, value } }) => (
                        <Select
                          needsTranslation={true}
                          value={value}
                          onChange={onChange}
                          label={'District'}
                          id="geo_district_id-label"
                          listItems={districts}
                        />
                      )}
                    />
                  </SelectWrapper>
                </Grid>
              </Grid>
              <Box sx={{ display: 'flex', justifyContent: 'flex-start' }}>
                <Button type="submit" variant="contained">
                  Save
                </Button>
              </Box>
            </Box>
          </form>
        </Box>
      </Grid>
    </Grid>
  );
};

export default DsDivisionUpdateComponent;
