import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm, SubmitHandler } from 'react-hook-form';

import { Grid, Typography, TextField, Autocomplete, Alert, Container } from '@mui/material';

import { AdminGramaService } from '..';
import { AdminCommonService as CommonService } from 'src/shared/services/common-service';

import { Grama } from 'src/shared/models/grama.model';
import { Province } from 'src/shared/models/province.model';
import { District } from 'src/shared/models/district.model';
import { DsDivision } from 'src/shared/models/ds-division.model';

import { ResourceURLList } from 'src/utils/resource-url-list';

import {
  UCreateContainerCard,
  UCreateContainerHeaderContent,
  UCreateContainerHeaderContentParent,
  UCreateFieldSection,
  UCreateInputField,
  UCreateSaveBtn,
  UCreateSelectFormControl,
} from 'src/components/u-commons';
import { BackButton } from 'src/components/back-button';

const GramaUpdateComponent = () => {
  const [provinces, setProvinces] = useState<Province[]>([]);
  const [districts, setDistricts] = useState<District[]>([]);
  const [dsDivisions, setDsDivisions] = useState<DsDivision[]>([]);
  const [content, setContent] = useState<Grama>({} as Grama);
  const id = Number(useParams().id);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    watch,
    clearErrors,
  } = useForm<Grama>();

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

  const getDsDivisions = async (provinceId: number, districtId: number) => {
    try {
      const response = await CommonService.dsdivision(districtId, provinceId);
      setDsDivisions(response?.data?.data as DsDivision[]);
    } catch (error) {
      console.error('Error fetching DS divisions:', error);
    }
  };

  const getGrama = async (id: number) => {
    try {
      const response = await AdminGramaService.findOne(id);
      const response_data = response?.data?.data as Grama;
      reset(response_data);
      setContent(response_data);
      if (response_data.geo_province_id) {
        getDistricts(response_data.geo_province_id);
      }
      if (response_data.geo_province_id && response_data.geo_district_id) {
        getDsDivisions(response_data.geo_province_id, response_data.geo_district_id);
      }
    } catch (error) {
      console.error('Error fetching Grama:', error);
    }
  };

  useEffect(() => {
    getProvinces();
    if (id) {
      getGrama(id);
    }
  }, [id]);

  const selectedProvince = watch('geo_province_id');
  const selectedDistrict = watch('geo_district_id');
  const selectedDivision = watch('geo_ds_division_id');

  useEffect(() => {
    if (provinces?.length > 0) {
      filterProvinceData();
    }

    if (districts?.length > 0) {
      filterDistrictData();
    }

    if (dsDivisions?.length > 0) {
      filterDivisionData();
    }
  }, [selectedProvince, selectedDistrict, selectedDivision, provinces, districts, dsDivisions]);

  const onSubmit: SubmitHandler<Grama> = async (data) => {
    const payload = {
      ...data,
      attribute: {},
      is_active: true,
      is_deleted: false,
      geo_district_id: selectedDistrictData?.id,
      geo_province_id: selectedProvinceData?.id,
      geo_ds_division_id: selectedDivisionData?.id,
    };

    try {
      let response: any = {};
      if (id) {
        response = await AdminGramaService.updateOne(id, payload);
      } else {
        response = await AdminGramaService.create(payload);
      }
      if (response.status === 201) {
        navigate(`/admin/${ResourceURLList.settings.grama}`);
        reset();
      }
    } catch (error) {
      console.error('Error saving Grama:', error);
    }
  };

  const [selectedProvinceData, setSelectedProvinceData] = useState<any>(null);
  const [selectedDistrictData, setSelectedDistrictData] = useState<any>(null);
  const [selectedDivisionData, setSelectedDivisionData] = useState<any>(null);

  const filterProvinceData = () => {
    const selectedData = provinces.filter((data) => data.id === content.geo_province_id);
    if (selectedData.length > 0) {
      setSelectedProvinceData(selectedData[0]);
      clearErrors('geo_province_id');
    }
  };

  const onProvinceChange = (data: any) => {
    const updatedContent = {
      ...content,
      geo_province_id: data.id,
      geo_district_id: '',
      geo_ds_division_id: '',
    };
    setContent(updatedContent as unknown as Grama);
    setSelectedProvinceData(data);
    reset(updatedContent as unknown as Grama);
    getDistricts(data?.id);
    setSelectedDistrictData(null);
    setSelectedDivisionData(null);
    setDsDivisions([]);
  };

  const filterDistrictData = () => {
    const selectedData = districts.filter((data) => data.id === content.geo_district_id);
    if (selectedData.length > 0) {
      setSelectedDistrictData(selectedData[0]);
      clearErrors('geo_district_id');
    }
  };

  const onDistrictChange = (data: any) => {
    setSelectedDistrictData(data);
    getDsDivisions(selectedProvinceData.id, data?.id);
  };

  const filterDivisionData = () => {
    const selectedData = dsDivisions.filter((data) => data.id === content.geo_ds_division_id);
    if (selectedData.length > 0) {
      setSelectedDivisionData(selectedData[0]);
      clearErrors('geo_ds_division_id');
    }
  };

  const onDivisionChange = (data: any) => {
    setSelectedDivisionData(data);
  };

  useEffect(() => {
    register('geo_province_id', { required: 'Geo Province is required' });
    register('geo_district_id', { required: 'Geo District is required' });
    register('geo_ds_division_id', { required: 'Geo Division is required' });
  }, [register]);

  return (
    <>
      <Container>
        <Grid container spacing={2}>
          <Grid item md={12} xs={12}>
            <UCreateContainerHeaderContentParent>
              <UCreateContainerHeaderContent>
                <BackButton URL={`/admin/${ResourceURLList.settings.grama}`} />
              </UCreateContainerHeaderContent>
              <UCreateContainerHeaderContent>
                <Typography variant="h2">Grama</Typography>
                <Typography variant="h4">Create || Update</Typography>
              </UCreateContainerHeaderContent>
            </UCreateContainerHeaderContentParent>

            <UCreateContainerCard>
              <Grid container spacing={2} sx={{ rowGap: '10px' }}>
                <Grid item md={6}>
                  <UCreateFieldSection>
                    <label htmlFor="">Name</label>
                    <UCreateInputField
                      placeholder="name"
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
                      placeholder="name"
                      variant="outlined"
                      sx={{ width: '100%' }}
                      {...register('longitude', { required: 'Longitude is required' })}
                    />
                    {errors.longitude && <Alert severity="error">{errors.longitude.message}</Alert>}
                  </UCreateFieldSection>
                </Grid>

                <Grid item md={6}>
                  <UCreateFieldSection>
                    <label htmlFor="">Latitude</label>
                    <UCreateInputField
                      placeholder="latitude"
                      variant="outlined"
                      sx={{ width: '100%' }}
                      {...register('latitude', { required: 'Latitude is required' })}
                    />
                    {errors.latitude && <Alert severity="error">{errors.latitude.message}</Alert>}
                  </UCreateFieldSection>
                </Grid>

                <Grid item md={6}>
                  <UCreateFieldSection>
                    <label htmlFor="">Province</label>
                    <UCreateSelectFormControl>
                      <Autocomplete
                        fullWidth
                        options={provinces}
                        getOptionLabel={(option: any) => option.name || ''}
                        onChange={(_event, data) => onProvinceChange(data)}
                        value={selectedProvinceData}
                        isOptionEqualToValue={(option, value) => option.id === value.id}
                        renderInput={(params) => <TextField {...params} label="Province" />}
                      />
                      {errors.geo_province_id && <Alert severity="error">{errors.geo_province_id.message}</Alert>}
                    </UCreateSelectFormControl>
                  </UCreateFieldSection>
                </Grid>

                <Grid item md={6}>
                  <UCreateFieldSection>
                    <label htmlFor="">District</label>
                    <UCreateSelectFormControl>
                      <Autocomplete
                        fullWidth
                        getOptionLabel={(option) => option.name}
                        options={districts}
                        onChange={(_event, data) => onDistrictChange(data)}
                        value={selectedDistrictData}
                        isOptionEqualToValue={(option, value) => option.id === value.id}
                        renderInput={(params) => <TextField {...params} label="District" />}
                      />
                      {errors.geo_district_id && <Alert severity="error">{errors.geo_district_id.message}</Alert>}
                    </UCreateSelectFormControl>
                  </UCreateFieldSection>
                </Grid>

                <Grid item md={6}>
                  <UCreateFieldSection>
                    <label htmlFor="">DS Division</label>
                    <UCreateSelectFormControl>
                      <Autocomplete
                        fullWidth
                        getOptionLabel={(option) => option.name}
                        options={dsDivisions}
                        onChange={(_event, data) => onDivisionChange(data)}
                        value={selectedDivisionData}
                        isOptionEqualToValue={(option, value) => option.id === value.id}
                        renderInput={(params) => <TextField {...params} label="Ds Division" />}
                      />

                      {errors.geo_ds_division_id && <Alert severity="error">{errors.geo_ds_division_id.message}</Alert>}
                    </UCreateSelectFormControl>
                  </UCreateFieldSection>
                </Grid>
              </Grid>

              <Grid container spacing={2} sx={{ justifyContent: 'flex-end', marginTop: '50px' }}>
                <Grid item md={3}>
                  <UCreateSaveBtn onClick={handleSubmit(onSubmit)} sx={{ mr: 1 }} fullWidth>
                    Save
                  </UCreateSaveBtn>
                </Grid>
              </Grid>
            </UCreateContainerCard>
          </Grid>
        </Grid>
      </Container>
    </>
  );
};

export default GramaUpdateComponent;
