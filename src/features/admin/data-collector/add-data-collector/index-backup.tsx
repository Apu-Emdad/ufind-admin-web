import React from 'react';

import { Box, Button, Card, Container, Grid, StepLabel, Typography, styled } from '@mui/material';
import { InputTextField, UButton } from 'src/components/u-commons';

import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import SettingsIcon from '@mui/icons-material/Settings';
import { StyledComponent } from '@emotion/styled';
import { UFormInputFieldSection } from 'src/login/components/login-form';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';

const steps = ['General Info', 'Medical', 'Asset', 'Income'];

const AddDataCollector = () => {
  const [activeStep, setActiveStep] = React.useState(3);
  const [completed, setCompleted] = React.useState<{
    [k: number]: boolean;
  }>({});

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

  const handleNext = () => {
    const newActiveStep =
      isLastStep() && !allStepsCompleted()
        ? // It's the last step, but not all steps have been completed,
          // find the first step that has been completed
          steps.findIndex((_step, i) => !(i in completed))
        : activeStep + 1;
    setActiveStep(newActiveStep);
  };

  // const handleBack = () => {
  //   setActiveStep((prevActiveStep) => prevActiveStep - 1);
  // };

  const handleStep = (step: number) => () => {
    setActiveStep(step);
  };

  // const handleComplete = () => {
  //   const newCompleted = completed;
  //   newCompleted[activeStep] = true;
  //   setCompleted(newCompleted);
  //   handleNext();
  // };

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
    `;

    return (
      <CustomAvatarCircle bgcolor={bgColor}>
        <SettingsIcon />
      </CustomAvatarCircle>
    );
  };

  const getUserProfileContents = () => {
    return (
      <Grid container spacing={2}>
        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">HH Head Name</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">HH Number</label>
            <DataCollectorInputField
              placeholder="name@savethechildren.org"
              variant="outlined"
              sx={{ width: '100%' }}
              type="number"
            />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <FormControl>
            <FormLabel id="demo-row-radio-buttons-group-label">HH Head Gender</FormLabel>
            <RadioGroup row aria-labelledby="demo-row-radio-buttons-group-label" name="row-radio-buttons-group">
              <FormControlLabel value="female" control={<Radio />} label="Female" />
              <FormControlLabel value="male" control={<Radio />} label="Male" />
            </RadioGroup>
          </FormControl>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">HH Head NIC Number</label>
            <DataCollectorInputField
              placeholder="name@savethechildren.org"
              variant="outlined"
              sx={{ width: '100%' }}
              type="number"
            />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <FormControl>
            <FormLabel id="demo-row-radio-buttons-group-label">Is Member Head?</FormLabel>
            <RadioGroup row aria-labelledby="demo-row-radio-buttons-group-label" name="row-radio-buttons-group">
              <FormControlLabel value="true" control={<Radio />} label="Yes" />
              <FormControlLabel value="false" control={<Radio />} label="No" />
            </RadioGroup>
          </FormControl>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Beneficiary Name</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Contact Number</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <FormControl>
            <FormLabel id="demo-row-radio-buttons-group-label">Beneficiary Gender</FormLabel>
            <RadioGroup row aria-labelledby="demo-row-radio-buttons-group-label" name="row-radio-buttons-group">
              <FormControlLabel value="female" control={<Radio />} label="Female" />
              <FormControlLabel value="male" control={<Radio />} label="Male" />
            </RadioGroup>
          </FormControl>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Beneficiary Id</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Beneficiary NIC Number</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Beneficiary Nic File Front</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Beneficiary Nic File Front URL</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Beneficiary Nic File Back</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Beneficiary Nic File Back URL</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Beneficiary Other Id</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Female Adult Member</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Male Adult Member</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Infant</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Toddler</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Female Elderly Member</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Male Elderly Member</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">School Going Children (Girls)</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">School Going Children (Boys)</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">HH Member Education Status</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">SSN Beneficiary</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Disabilities For HH Breadwinners</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Disabilities For Breadwinners</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Disabilities For HH</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Energy Used For Cooking</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Follow Strategies To Cover Household Expenditure</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Sold HH Assets</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Current Source Of Food</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Date Of Birth</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Address</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Samurdhi</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">School Going Children (Boys)</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <FormControl>
            <FormLabel id="demo-row-radio-buttons-group-label">Gender</FormLabel>
            <RadioGroup row aria-labelledby="demo-row-radio-buttons-group-label" name="row-radio-buttons-group">
              <FormControlLabel value="female" control={<Radio />} label="Female" />
              <FormControlLabel value="male" control={<Radio />} label="Male" />
            </RadioGroup>
          </FormControl>
        </Grid>

        <Grid item md={4}>
          <FormControl>
            <FormLabel id="demo-row-radio-buttons-group-label">Status</FormLabel>
            <RadioGroup row aria-labelledby="demo-row-radio-buttons-group-label" name="row-radio-buttons-group">
              <FormControlLabel value="active" control={<Radio />} label="Active" />
              <FormControlLabel value="inactive" control={<Radio />} label="In Active" />
            </RadioGroup>
          </FormControl>
        </Grid>

        <Grid item md={4}>
          <FormControl>
            <FormLabel id="demo-row-radio-buttons-group-label">User Type</FormLabel>
            <RadioGroup row aria-labelledby="demo-row-radio-buttons-group-label" name="row-radio-buttons-group">
              <FormControlLabel value="admin" control={<Radio />} label="Admin" />
              <FormControlLabel value="general" control={<Radio />} label="General" />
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
          <UFormInputFieldSection>
            <label htmlFor="">UUID</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <FormControl>
            <FormLabel id="demo-row-radio-buttons-group-label">Needed Health Assistance</FormLabel>
            <RadioGroup row aria-labelledby="demo-row-radio-buttons-group-label" name="row-radio-buttons-group">
              <FormControlLabel value="1" control={<Radio />} label="Yes" />
              <FormControlLabel value="0" control={<Radio />} label="No" />
            </RadioGroup>
          </FormControl>
        </Grid>

        <Grid item md={4}>
          <FormControl>
            <FormLabel id="demo-row-radio-buttons-group-label">Able to recieve healthcare</FormLabel>
            <RadioGroup row aria-labelledby="demo-row-radio-buttons-group-label" name="row-radio-buttons-group">
              <FormControlLabel value="1" control={<Radio />} label="Yes" />
              <FormControlLabel value="0" control={<Radio />} label="No" />
            </RadioGroup>
          </FormControl>
        </Grid>

        <Grid item md={4}>
          <FormControl>
            <FormLabel id="demo-row-radio-buttons-group-label">Know Drinking & Cooking</FormLabel>
            <RadioGroup row aria-labelledby="demo-row-radio-buttons-group-label" name="row-radio-buttons-group">
              <FormControlLabel value="1" control={<Radio />} label="Yes" />
              <FormControlLabel value="0" control={<Radio />} label="No" />
            </RadioGroup>
          </FormControl>
        </Grid>

        <Grid item md={4}>
          <FormControl>
            <FormLabel id="demo-row-radio-buttons-group-label">Washing Bathing</FormLabel>
            <RadioGroup row aria-labelledby="demo-row-radio-buttons-group-label" name="row-radio-buttons-group">
              <FormControlLabel value="1" control={<Radio />} label="Yes" />
              <FormControlLabel value="0" control={<Radio />} label="No" />
            </RadioGroup>
          </FormControl>
        </Grid>

        <Grid item md={4}>
          <FormControl>
            <FormLabel id="demo-row-radio-buttons-group-label">Hygiene Needs</FormLabel>
            <RadioGroup row aria-labelledby="demo-row-radio-buttons-group-label" name="row-radio-buttons-group">
              <FormControlLabel value="1" control={<Radio />} label="Yes" />
              <FormControlLabel value="0" control={<Radio />} label="No" />
            </RadioGroup>
          </FormControl>
        </Grid>

        <Grid item md={4}>
          <FormControl>
            <FormLabel id="demo-row-radio-buttons-group-label">Agriculture</FormLabel>
            <RadioGroup row aria-labelledby="demo-row-radio-buttons-group-label" name="row-radio-buttons-group">
              <FormControlLabel value="1" control={<Radio />} label="Yes" />
              <FormControlLabel value="0" control={<Radio />} label="No" />
            </RadioGroup>
          </FormControl>
        </Grid>

        <Grid item md={4}>
          <FormControl>
            <FormLabel id="demo-row-radio-buttons-group-label">Purchase water</FormLabel>
            <RadioGroup row aria-labelledby="demo-row-radio-buttons-group-label" name="row-radio-buttons-group">
              <FormControlLabel value="1" control={<Radio />} label="Yes" />
              <FormControlLabel value="0" control={<Radio />} label="No" />
            </RadioGroup>
          </FormControl>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Child Behavior Changes</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Response Behavior Changes</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Vulnerable Group</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Reasons For No Access</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Accessed Healthcare Facilities</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Distress Condition</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Difficulty Seeing</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Difficulty Walking</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Difficulty Hearing</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Difficulty Remembering</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Difficulty Self Care</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Difficulty Communicating</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Cancer</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Ckdu related illness</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Heart disease</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">High Blood Pressure</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>
      </Grid>
    );
  };

  const getAssetContents = () => {
    return (
      <Grid container spacing={2}>
        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">UUID</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Live Stock Number Of Cows</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Live Stock Number Of Goats</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Live Stock Number Of Swine</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Live Stock Number Of Poultry</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Live Stock Number Of Bees</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Live Stock Number Of Other Animals</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Access to land</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Housing</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Wash Facilities</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Sanitation</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Household Assets</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Livelihood Assets</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Educational Assets</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Farm Activities</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Agriculture Yields Usage</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Housing Space</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Drinking Water</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">World bank list</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Agriculture Equipments</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Select Educational Assets</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>
      </Grid>
    );
  };

  const getIncomeContents = () => {
    return (
      <Grid container spacing={2}>
        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">UUID</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Eating Habits Changed</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Education Impact</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Child Care Impact</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Banking Status</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Preferred Cash Assistance Method</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Bank Type</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Top Needs</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Item Availability</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">News update method</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Challenges Recieving Emergency Updates</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Has Mobile Phone</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Government Schemes</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Debit From Abroad</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">Debit From Family Members</label>
            <DataCollectorInputField placeholder="name@savethechildren.org" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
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
                <Typography variant="h2">Data Collector</Typography>
                <Typography variant="h4">Home - Data Collecto - Add</Typography>
              </HeaderContent>
              <HeaderButtonSection>
                <UButton>Add Data Collector</UButton>
              </HeaderButtonSection>
            </Header>

            <StepperCard>
              <Grid container spacing={2} sx={{ marginBottom: '20px' }}>
                <Grid item md={6}>
                  <UFormInputFieldSection>
                    <label htmlFor="">First Name</label>
                    <DataCollectorInputField
                      placeholder="name@savethechildren.org"
                      variant="outlined"
                      sx={{ width: '100%' }}
                    />
                  </UFormInputFieldSection>
                </Grid>

                <Grid item md={6}>
                  <UFormInputFieldSection>
                    <label htmlFor="">Last Name</label>
                    <DataCollectorInputField
                      placeholder="name@savethechildren.org"
                      variant="outlined"
                      sx={{ width: '100%' }}
                    />
                  </UFormInputFieldSection>
                </Grid>
              </Grid>

              <StepperParent sx={{ width: '100%' }}>
                <DataCollectorStepper nonLinear activeStep={activeStep}>
                  {steps.map((label, index) => (
                    <Step key={label} completed={completed[index]}>
                      <StepLabel StepIconComponent={StepIconComponent} onClick={handleStep(index)}>
                        {index + 1}. {label}
                      </StepLabel>
                      {/* <StepButton color="inherit" onClick={handleStep(index)}>
                        <StepLabel StepIconComponent={StepIconComponent}> */}
                      {/* I am custom label */}
                      {/* </StepLabel>
                        {index + 1}. {label}
                      </StepButton> */}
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
                        {/* <Button color="inherit" disabled={activeStep === 0} onClick={handleBack} sx={{ mr: 1 }}>
                          Back
                        </Button> */}
                        <Box sx={{ flex: '1 1 auto' }} />
                        <ClearDataBtn sx={{ mr: 1 }}>Clear Data</ClearDataBtn>
                        <SaveBtn onClick={handleNext} sx={{ mr: 1 }}>
                          Save & Continue
                        </SaveBtn>
                        {/* {activeStep !== steps.length &&
                          (completed[activeStep] ? (
                            <Typography variant="caption" sx={{ display: 'inline-block' }}>
                              Step {activeStep + 1} already completed
                            </Typography>
                          ) : (
                            <Button onClick={handleComplete}>
                              {completedSteps() === totalSteps() - 1 ? 'Finish' : 'Complete Step'}
                            </Button>
                          ))} */}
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

export default AddDataCollector;

const CustomBtn = styled(Button)`
  border-radius: 4px;
  height: 40px;
  min-width: 120px;
  padding: 0 10px;
  display: grid;
  place-items: center;
  font-size: 14px;
  line-height: 22px;
  text-align: left;
  font-weight: 600;
  text-transform: capitalize;
`;

const ClearDataBtn = styled(CustomBtn)`
  background: #e4e4e4;
  color: #0d0e12;

  &:hover {
    background: #e4e4e4;
    color: #0d0e12;
  }
`;

const SaveBtn = styled(CustomBtn)`
  background: #186ade;
  color: #ffffff;

  &:hover {
    background: #186ade;
    color: #ffffff;
  }
`;

const DataCollectorInputField = styled(InputTextField)`
  border: 1px solid #e4e4e4;
  border-radius: 4px;
  height: 42px;
  padding: 0 16px;
  display: flex;
  align-items: center;
  justify-content: flex-start;

  .MuiInputBase-root {
    width: 100%;

    input {
      height: 42px;
    }
  }
`;

const StepperCard = styled(Card)`
  margin-top: 20px;
  padding: 36px 80px;
`;

const StepperParent = styled(Box)``;

const DataCollectorStepper = styled(Stepper)`
  justify-content: space-between;

  .MuiStepLabel-root {
    display: flex;
    flex-direction: column;
    row-gap: 12px;
  }

  .MuiStepConnector-root {
    display: none;
  }
`;

const HeaderButtonSection = styled(Box)`
  display: flex;
  column-gap: 12px;
  align-items: center;
`;

const HeaderContent = styled(Box)`
  display: flex;
  flex-direction: column;
  row-gap: 2px;

  h2 {
    font-size: 18px;
    font-weight: bold;
    color: #172b4d;
    text-align: left;
    line-height: 24px;
  }

  h4 {
    font-size: 12px;
    line-height: 14px;
    color: #969696;
    font-weight: normal;
    text-align: left;
  }
`;

const Header = styled(Box)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 30px;
`;
