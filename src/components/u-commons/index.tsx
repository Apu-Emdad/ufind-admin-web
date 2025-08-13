import { Box, Card, FormControl, TextField, styled } from '@mui/material';
import Button from '@mui/material/Button';

export const UButton = styled(Button)`
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14p;x
  line-height: 20px
  text-align: left;
  background: #186ADE;
  border-radius: 4px;
  color: #FFF;
  padding: 0 30px;

  &:hover {
    background: #186ADE;
  }
`;

export const InputTextField = styled(TextField)`
  input {
    padding: 0;
    border: unset;

    &:before,
    &:after {
      content: unset !important;
    }

    &::placeholder {
      font-size: 12px;
      font-weight: normal;
      color: #737373;
      line-height: 20px;
    }
  }

  fieldset {
    border: unset;
  }
`;

export const UCreateContainerCard = styled(Card)`
  margin-top: 20px;
  padding: 20px 30px;
  box-shadow: rgba(149, 157, 165, 0.2) 0px 8px 24px;
`;

export const UCreateContainerHeaderContentParent = styled(Box)`
  display: flex;
  column-gap: 10px;
`;

export const UCreateContainerHeaderContent = styled(Box)`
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

export const UCreateContainerHeader = styled(Box)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 30px;
`;

export const UCreateFieldSection = styled('div')`
  label {
    margin: 0;
    font-size: 16px;
    font-weight: bold;
    color: #1c2e40;
    line-height: 24px;
    text-align: left;
  }

  .input-with-icon {
    display: flex;
    align-items: center;
  }
`;

export const UCreateInputField = styled(InputTextField)`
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

export const UCreateSaveBtn = styled(CustomBtn)`
  background: #186ade;
  color: #ffffff;

  &:hover {
    background: #186ade;
    color: #ffffff;
  }
`;

export const USearchInputFiled = styled(InputTextField)`
  border: 1px solid #0000001c;
  border-radius: 4px;
  padding: 0 15px;
  height: 42px;
  display: grid;
  place-items: center;
`;

export const UCreateSelectFormControl = styled(FormControl)`
  height: 40px;
  border: 1px solid #e4e4e4 !important;
  border-radius: 4px;
  display: flex;
  flex-direction: column;

  .MuiFormLabel-root {
    display: none;
  }

  .MuiInputBase-root {
    height: 40px;
  }

  .MuiSelect-select {
    padding: 0 10px;
  }

  .MuiOutlinedInput-notchedOutline {
    display: none;
  }
`;
