import React, { useEffect, useState } from 'react';

import { Autocomplete, Box, Button, Container, Grid, StepLabel, TextField, Typography, styled } from '@mui/material';
import { UCreateFieldSection, UCreateSelectFormControl } from 'src/components/u-commons';

import Step from '@mui/material/Step';
import { StyledComponent } from '@emotion/styled';
import { UFormInputFieldSection } from 'src/login/components/login-form';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';

import ComputerIcon from 'src/assets/images/static/computer-icon.svg';
import { Grama } from 'src/shared/models/grama.model';
import { DsDivision } from 'src/shared/models/ds-division.model';
import { District } from 'src/shared/models/district.model';
import { Province } from 'src/shared/models/province.model';
import { AdminCommonService as CommonService } from 'src/shared/services/common-service';
import {
  ClearDataBtn,
  DataCollectorInputField,
  DataCollectorStepper,
  Header,
  HeaderContent,
  PermissionContainerParent,
  PermissionListContainer,
  PermissionType,
  ProfileReviewContentWrapper,
  ProfileReviewGeoContentWrapper,
  ProfileReviewGeoWrapper,
  ReviewGeoSection,
  ReviewPermissionSection,
  ReviewProfileContainerParent,
  ReviewProfileDetailsSection,
  RoleCard,
  SaveBtn,
  StatusSection,
  StepperCard,
  StepperParent,
} from './styled-components';
import { StaticGramaData, StepperSteps as steps } from '../static-data';
import { getApiRequestData } from './api-requests';

const UserManageAdd = () => {
  const [activeStep, setActiveStep] = React.useState(0);
  const [completed, setCompleted] = React.useState<{
    [k: number]: boolean;
  }>({});

  const [provinces, setProvinces] = useState<Province[]>([]);
  const [districts, setDistricts] = useState<District[]>([]);
  const [dsDivisions, setDsDivisions] = useState<DsDivision[]>([]);
  const [gramaList, setGramaList] = useState<DsDivision[]>([]);
  const [content, setContent] = useState<Grama>({} as Grama);

  const totalSteps = () => {
    return steps.length;
  };

  const completedSteps = () => {
    return Object.keys(completed).length;
  };

  const isLastStep = () => {
    return activeStep === totalSteps() - 1;
  };

  const allStepsCompleted = () => {
    return completedSteps() === totalSteps();
  };

  useEffect(() => {
    getApiRequestData<Province>(CommonService.province, setProvinces);
  }, []);

  const [selectedProvinceData, setSelectedProvinceData] = useState<any>(null);
  const [selectedDistrictData, setSelectedDistrictData] = useState<any>(null);
  const [selectedDivisionData, setSelectedDivisionData] = useState<any>(null);
  const [selectedGramaData, setSelectedGramaData] = useState<any>(null);

  const onProvinceChange = (data: any) => {
    const updatedContent = {
      ...content,
      geo_province_id: data.id,
      geo_district_id: '',
      geo_ds_division_id: '',
    };
    setContent(updatedContent as unknown as Grama);
    setSelectedProvinceData(data);
    getApiRequestData<District>(CommonService.district, setDistricts, data?.id);
    setSelectedDistrictData(null);
    setSelectedDivisionData(null);
    setDsDivisions([]);
  };

  const onDistrictChange = (data: any) => {
    setSelectedDistrictData(data);
    getApiRequestData<District>(CommonService.dsdivision, setDsDivisions, selectedProvinceData.id, data?.id);
  };

  const onDivisionChange = (data: any) => {
    setSelectedDivisionData(data);
    setGramaList(StaticGramaData as any);
  };

  const onGramaChange = (data: any) => {
    setSelectedGramaData(data);
  };

  const handleNext = () => {
    const newActiveStep =
      isLastStep() && !allStepsCompleted()
        ? // It's the last step, but not all steps have been completed,
          // find the first step that has been completed
          steps.findIndex((_step, i) => !(i in completed))
        : activeStep + 1;
    setActiveStep(newActiveStep);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleStep = (step: number) => () => {
    setActiveStep(step);
  };

  const handleReset = () => {
    setActiveStep(0);
    setCompleted({});
  };

  const StepIconComponent = (props: any) => {
    const { active } = props;

    const bgColor = active ? '#D0E3FF' : '#EFEFEF';

    const CustomAvatarCircle: StyledComponent<any> = styled(Box)`
      width: 55px;
      height: 55px;
      background: ${(props) => props.bgcolor};
      border-radius: 50%;
      display: grid;
      place-items: center;
      cursor: pointer;
    `;

    return <CustomAvatarCircle bgcolor={bgColor}>{/* <SettingsIcon /> */}</CustomAvatarCircle>;
  };

  const getUserProfileContents = () => {
    return (
      <Grid container spacing={2}>
        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Full Name</label>
            <DataCollectorInputField placeholder="Kushal Mendis" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">User Name</label>
            <DataCollectorInputField placeholder="kushal99" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Email</label>
            <DataCollectorInputField
              placeholder="kushal.mendis@gmail.com"
              variant="outlined"
              sx={{ width: '100%' }}
              type="email"
            />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Designation</label>
            <DataCollectorInputField placeholder="" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Organization</label>
            <DataCollectorInputField placeholder="" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Staff ID</label>
            <DataCollectorInputField placeholder="kushal.mendis@gmail.com" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <FormControl>
            <FormLabel id="demo-row-radio-buttons-group-label" sx={{ fontWeight: 'bold', color: '#1c2e40' }}>
              Gender
            </FormLabel>
            <RadioGroup row aria-labelledby="demo-row-radio-buttons-group-label" name="row-radio-buttons-group">
              <FormControlLabel value="female" control={<Radio />} label="Female" />
              <FormControlLabel value="male" control={<Radio />} label="Male" />
            </RadioGroup>
          </FormControl>
        </Grid>

        <Grid item md={4}>
          <FormControl>
            <FormLabel id="demo-row-radio-buttons-group-label" sx={{ fontWeight: 'bold', color: '#1c2e40' }}>
              Status
            </FormLabel>
            <RadioGroup row aria-labelledby="demo-row-radio-buttons-group-label" name="row-radio-buttons-group">
              <FormControlLabel value="true" control={<Radio />} label="Active" />
              <FormControlLabel value="false" control={<Radio />} label="Inactive" />
            </RadioGroup>
          </FormControl>
        </Grid>
      </Grid>
    );
  };

  const getMedicalContents = () => {
    return (
      <Grid container spacing={2}>
        <Grid item md={4}>
          <RoleCard>
            <div className="image-section">
              <img src={ComputerIcon} alt="" />
            </div>
            <div className="contents">
              <h2 className="title">WBB Management</h2>
              <h2 className="sub-title">Web & Android</h2>
            </div>
          </RoleCard>
        </Grid>

        <Grid item md={4}>
          <RoleCard>
            <div className="image-section">
              <img src={ComputerIcon} alt="" />
            </div>
            <div className="contents">
              <h2 className="title">Local Administration</h2>
              <h2 className="sub-title">Web & Android</h2>
            </div>
          </RoleCard>
        </Grid>

        <Grid item md={4}>
          <RoleCard>
            <div className="image-section">
              <img src={ComputerIcon} alt="" />
            </div>
            <div className="contents">
              <h2 className="title">Information Validators</h2>
              <h2 className="sub-title">Web & Android</h2>
            </div>
          </RoleCard>
        </Grid>

        <Grid item md={4}>
          <RoleCard>
            <div className="image-section">
              <img src={ComputerIcon} alt="" />
            </div>
            <div className="contents">
              <h2 className="title">Admin</h2>
              <h2 className="sub-title">Web & Android</h2>
            </div>
          </RoleCard>
        </Grid>

        <Grid item md={4}>
          <RoleCard>
            <div className="image-section">
              <img src={ComputerIcon} alt="" />
            </div>
            <div className="contents">
              <h2 className="title">Data Collector</h2>
              <h2 className="sub-title">Web & Android</h2>
            </div>
          </RoleCard>
        </Grid>
      </Grid>
    );
  };

  const getAssetContents = () => {
    return (
      <PermissionContainerParent>
        <Grid container spacing={2}>
          <Grid item md={12}>
            <h2 className="permission-title">Permissions</h2>
          </Grid>

          <Grid item md={12}>
            <PermissionListContainer>
              <PermissionType hasRightBorder={'true'}>
                <p className="permission-type-title">Data Collection</p>
              </PermissionType>

              <PermissionType hasRightBorder>
                <p className="permission-type-title">Data Sync</p>
              </PermissionType>

              <PermissionType hasRightBorder>
                <p className="permission-type-title">View Data</p>
              </PermissionType>

              <PermissionType hasRightBorder>
                <p className="permission-type-title">Data Update</p>
              </PermissionType>

              <PermissionType hasRightBorder>
                <p className="permission-type-title">Data Fetch</p>
              </PermissionType>

              <PermissionType hasRightBorder={'true'}>
                <p className="permission-type-title">My Assigned Tasks</p>
              </PermissionType>
            </PermissionListContainer>
          </Grid>
        </Grid>
      </PermissionContainerParent>
    );
  };

  const getReviewAndSubmitContents = () => {
    return (
      <ReviewProfileContainerParent>
        <ReviewProfileDetailsSection>
          <Grid container spacing={2}>
            <Grid item md={12}>
              <h2 className="profile-details-title">Profile Details</h2>
            </Grid>

            <Grid item md={3} sm={12}>
              <ProfileReviewContentWrapper>
                <h2 className="profile-title-name">Full Name:</h2>
                <h2 className="profile-title-value">Kusal Mendis</h2>
              </ProfileReviewContentWrapper>
            </Grid>

            <Grid item md={3} sm={12}>
              <ProfileReviewContentWrapper>
                <h2 className="profile-title-name">User Name:</h2>
                <h2 className="profile-title-value">KusalMendis</h2>
              </ProfileReviewContentWrapper>
            </Grid>

            <Grid item md={3} sm={12}>
              <ProfileReviewContentWrapper>
                <h2 className="profile-title-name">Gender:</h2>
                <h2 className="profile-title-value">Male</h2>
              </ProfileReviewContentWrapper>
            </Grid>

            <Grid item md={3} sm={12}>
              <ProfileReviewContentWrapper>
                <h2 className="profile-title-name">Email:</h2>
                <h2 className="profile-title-value">kusal.mendis@gmail.com</h2>
              </ProfileReviewContentWrapper>
            </Grid>

            <Grid item md={6} sm={12}>
              <StatusSection>
                <ProfileReviewContentWrapper>
                  <h2 className="profile-title-name">Status</h2>
                  <h2 className="profile-title-status">Active</h2>
                </ProfileReviewContentWrapper>

                <ProfileReviewContentWrapper>
                  <h2 className="profile-title-name">Role</h2>
                  <h2 className="profile-title-data-role">Data Collector</h2>
                </ProfileReviewContentWrapper>
              </StatusSection>
            </Grid>
          </Grid>
          <hr className="line-break" />
        </ReviewProfileDetailsSection>

        <ReviewPermissionSection>
          <Grid container spacing={2}>
            <Grid item md={12}>
              <h2 className="profile-details-title">Permission</h2>
            </Grid>

            <Grid item md={4} sm={12}>
              <ProfileReviewContentWrapper>
                <h2 className="profile-title-name">Selected Permission:</h2>
                <div className="profile-permission-value-wrapper">
                  <h2 className="profile-permission-value">6</h2>
                </div>
              </ProfileReviewContentWrapper>
            </Grid>
          </Grid>
          <hr className="line-break" />
        </ReviewPermissionSection>

        <ReviewGeoSection>
          <Grid container spacing={2}>
            <Grid item md={12}>
              <h2 className="profile-details-title">Geo</h2>
            </Grid>

            <Grid item md={12} sm={12}>
              <ProfileReviewGeoWrapper>
                <ProfileReviewGeoContentWrapper>
                  <h2 className="profile-title-name geo-title">Permitted For</h2>
                </ProfileReviewGeoContentWrapper>

                <ProfileReviewGeoContentWrapper>
                  <h2 className="profile-title-name">Province</h2>
                  <div className="profile-geo-value-wrapper" style={{ background: '#FFE6DC' }}>
                    <h2 className="profile-geo-value">6</h2>
                  </div>
                </ProfileReviewGeoContentWrapper>

                <ProfileReviewGeoContentWrapper>
                  <h2 className="profile-title-name">District</h2>
                  <div className="profile-geo-value-wrapper" style={{ background: '#DDEECA' }}>
                    <h2 className="profile-geo-value">2</h2>
                  </div>
                </ProfileReviewGeoContentWrapper>

                <ProfileReviewGeoContentWrapper>
                  <h2 className="profile-title-name">Division</h2>
                  <div className="profile-geo-value-wrapper" style={{ background: '#FFEFBE' }}>
                    <h2 className="profile-geo-value">3</h2>
                  </div>
                </ProfileReviewGeoContentWrapper>

                <ProfileReviewGeoContentWrapper>
                  <h2 className="profile-title-name">Grama</h2>
                  <div className="profile-geo-value-wrapper" style={{ background: '#FCE1EB' }}>
                    <h2 className="profile-geo-value">2</h2>
                  </div>
                </ProfileReviewGeoContentWrapper>
              </ProfileReviewGeoWrapper>
            </Grid>
          </Grid>
        </ReviewGeoSection>
      </ReviewProfileContainerParent>
    );
  };

  const getIncomeContents = () => {
    return (
      <Grid container spacing={2}>
        <Grid item md={6}>
          <UCreateFieldSection>
            <label htmlFor="">Province</label>
            <UCreateSelectFormControl>
              <Autocomplete
                fullWidth
                options={provinces}
                getOptionLabel={(option: any) => option.name}
                onChange={(_event, data) => onProvinceChange(data)}
                value={selectedProvinceData}
                isOptionEqualToValue={(option, value) => option.id === value.id}
                renderInput={(params) => <TextField {...params} label="Province" />}
              />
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
            </UCreateSelectFormControl>
          </UCreateFieldSection>
        </Grid>

        <Grid item md={6}>
          <UCreateFieldSection>
            <label htmlFor="">Grama</label>
            <UCreateSelectFormControl>
              <Autocomplete
                fullWidth
                getOptionLabel={(option) => option.name}
                options={gramaList}
                onChange={(_event, data) => onGramaChange(data)}
                value={selectedGramaData}
                isOptionEqualToValue={(option, value) => option.id === value.id}
                renderInput={(params) => <TextField {...params} label="Grama" />}
              />
            </UCreateSelectFormControl>
          </UCreateFieldSection>
        </Grid>
      </Grid>
    );
  };

  const getCurrentStepContent = (currentStep: number) => {
    switch (currentStep) {
      case 0:
        return getUserProfileContents();
      case 1:
        return getMedicalContents();
      case 2:
        return getAssetContents();
      case 3:
        return getIncomeContents();
      case 4:
        return getReviewAndSubmitContents();
      default:
        return <h2>Please give correct step</h2>;
    }
  };

  return (
    <Container maxWidth="xl">
      <Grid container>
        <Grid item md={12}>
          <React.Fragment>
            <Header>
              <HeaderContent>
                <Typography variant="h2">User Info</Typography>
                <Typography variant="h4">Home - User Info</Typography>
              </HeaderContent>
            </Header>

            <StepperCard>
              <StepperParent sx={{ width: '100%' }}>
                <DataCollectorStepper nonLinear activeStep={activeStep}>
                  {steps.map((label, index) => (
                    <Step key={label} completed={completed[index]}>
                      <StepLabel StepIconComponent={StepIconComponent} onClick={handleStep(index)}>
                        {index + 1}. {label}
                      </StepLabel>
                    </Step>
                  ))}
                </DataCollectorStepper>
                <hr />
                <div>
                  {allStepsCompleted() ? (
                    <React.Fragment>
                      <Typography sx={{ mt: 2, mb: 1 }}>All steps completed - you&apos;re finished</Typography>
                      <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                        <Box sx={{ flex: '1 1 auto' }} />
                        <Button onClick={handleReset}>Reset</Button>
                      </Box>
                    </React.Fragment>
                  ) : (
                    <React.Fragment>
                      {getCurrentStepContent(activeStep)}

                      <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                        <ClearDataBtn color="inherit" disabled={activeStep === 0} onClick={handleBack} sx={{ mr: 1 }}>
                          Previous
                        </ClearDataBtn>
                        <Box sx={{ flex: '1 1 auto' }} />
                        <ClearDataBtn sx={{ mr: 1 }}>Clear Data</ClearDataBtn>
                        <SaveBtn onClick={handleNext} sx={{ mr: 1 }}>
                          Save & Continue
                        </SaveBtn>
                      </Box>
                    </React.Fragment>
                  )}
                </div>
              </StepperParent>
            </StepperCard>
          </React.Fragment>
        </Grid>
      </Grid>
    </Container>
  );
};

export default UserManageAdd;
