import { StyledComponent } from '@emotion/styled';
import { Box, Button, Card, Stepper, styled } from '@mui/material';
import { InputTextField } from 'src/components/u-commons';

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
      width: 80px;
    }
  }

  .contents {
    display: flex;
    flex-direction: column;
    row-gap: 5px;
    width: calc(100% - 80px);

    .title {
      color: #043274;
      margin: 0;
      font-size: 18px;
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

const ReviewGeoSection = styled('div')``;

const ProfileReviewGeoContentWrapper = styled('div')`
  display: flex;
  align-items: center;
  flex-direction: row-reverse;
  column-gap: 2px;

  .profile-geo-value-wrapper {
    width: 55px;
    height: 38px;
    display: grid;
    place-items: center;
    border-radius: 4px;

    .profile-geo-value {
      color: #172b4d;
      font-size: 14px;
      line-height: 20px;
      text-align: left;
      margin: 0;
    }
  }
`;

const ProfileReviewGeoWrapper = styled('div')`
  display: flex;
  column-gap: 5px;
  align-items: center;

  .geo-title {
    font-weight: 300;
  }
`;

const ReviewPermissionSection = styled('div')`
  .profile-title-name {
    font-weight: 300 !important;
  }

  .profile-permission-value-wrapper {
    background: #d9efed;
    border-radius: 4px;
    width: 55px;
    height: 38px;
    display: grid;
    place-items: center;

    .profile-permission-value {
      font-size: 14px;
      color: #0ba3a8;
      margin: 0;
      text-align: left;
      line-height: 20px;
    }
  }
`;

const StatusSection = styled('div')`
  display: flex;
  column-gap: 100px;
`;

const ProfileReviewContentWrapper = styled('div')`
  display: flex;
  column-gap: 10px;

  .line-break {
    color: #efefef;
  }

  .profile-title-status {
    background: #bfffee;
    padding: 2px 4px;
    color: #00ac7d;
    font-size: 14px;
    text-align: left;
    line-height: 20px;
    border-radius: 4px;
    height: 26px;
  }

  .profile-title-data-role {
    background: #03a9f4;
    padding: 2px 4px;
    color: #ffffff;
    font-size: 14px;
    text-align: left;
    line-height: 20px;
    border-radius: 4px;
    height: 26px;
  }
`;

const ReviewProfileDetailsSection = styled('div')`
  .line-break {
    margin-top: 20px;
    margin-bottom: 20px;
    background: #f5f5f5cf;
  }
`;

const ReviewProfileContainerParent = styled('div')`
  .profile-details-title {
    color: #172b4d;
    margin: 0;
    font-size: 16px;
    text-align: left;
    line-height: 24px;
  }

  .profile-title-name {
    color: #000000;
    margin: 0;
    font-size: 14px;
    text-align: left;
    line-height: 24px;
  }

  .profile-title-value {
    margin: 0;
    color: #707070;
    font-size: 14px;
    text-align: left;
    line-height: 24px;
  }
`;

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
  row-gap: 10px;
`;

const PermissionType: StyledComponent<any> = styled('div')`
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

export {
  RoleCard,
  ClearDataBtn,
  SaveBtn,
  DataCollectorInputField,
  StepperCard,
  StepperParent,
  DataCollectorStepper,
  HeaderContent,
  Header,
  ReviewGeoSection,
  ProfileReviewGeoContentWrapper,
  ProfileReviewGeoWrapper,
  ReviewPermissionSection,
  StatusSection,
  ProfileReviewContentWrapper,
  ReviewProfileDetailsSection,
  ReviewProfileContainerParent,
  PermissionContainerParent,
  PermissionListContainer,
  PermissionType,
};
