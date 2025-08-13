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

import ComputerIcon from 'src/assets/images/static/computer-icon.svg';

const steps = ['User Info', 'Role', 'Permission', 'Geo Setup', 'Review & Submit'];

const AddDataCollector = () => {
  const [activeStep, setActiveStep] = React.useState(2);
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
            <label htmlFor="">Full Name</label>
            <DataCollectorInputField placeholder="Kushal Mendis" variant="outlined" sx={{ width: '100%' }} />
          </UFormInputFieldSection>
        </Grid>

        <Grid item md={4}>
          <UFormInputFieldSection>
            <label htmlFor="">User Name</label>
            <DataCollectorInputField placeholder="kushal99" variant="outlined" sx={{ width: '100%' }} type="number" />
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
              <FormControlLabel value="true" control={<Radio />} label="Yes" />
              <FormControlLabel value="false" control={<Radio />} label="No" />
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

          <Grid item md={6}>
            <PermissionListContainer>
              <PermissionType hasRightBorder>
                <p className="permission-type-title">Data Collection</p>
              </PermissionType>

              <PermissionType hasRightBorder>
                <p className="permission-type-title">Data Sync</p>
              </PermissionType>
            </PermissionListContainer>
          </Grid>
        </Grid>
      </PermissionContainerParent>
    );
  };

  const PermissionContainerParent = styled('div')`
    .permission-title {
      color: #005efe;
      margin: 0;
      font-size: 20px;
      text-align: left;
      line-height: 28px;
      font-weight: bold;
    }
  `;

  const PermissionListContainer = styled('div')`
    display: flex;
    column-gap: 20px;
    flex-wrap: wrap;
  `;

  const PermissionType: any = styled('div')`
    background: #ddeeca;
    padding: 15px;
    border-radius: 5px;
    cursor: pointer;

    .permission-type-title {
      font-weight: 500;
      font-size: 16px;
      color: #000000;
      margin: 0;
      text-align: left;
      line-height: 20px;
    }
  `;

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
                        <Button color="inherit" disabled={activeStep === 0} onClick={handleBack} sx={{ mr: 1 }}>
                          Previous
                        </Button>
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

const RoleCard = styled(Card)`
  background: #f3f3f3;
  border-radius: 5px;
  padding: 10px;
  box-shadow: unset;
  display: flex;
  column-gap: 5px;
  cursor: pointer;

  .image-section {
    width: 120px;

    img {
      width: 100px;
    }
  }

  .contents {
    display: flex;
    flex-direction: column;
    row-gap: 5px;

    .title {
      color: #043274;
      margin: 0;
      font-size: 26px;
      text-align: left;
      line-height: 28px;
    }

    .sub-title {
      color: #043274;
      margin: 0;
      font-size: 14px;
      text-align: left;
      line-height: 22px;
      font-weight: 300;
    }
  }
`;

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
