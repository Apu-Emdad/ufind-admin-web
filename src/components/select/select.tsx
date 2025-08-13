import styled from '@emotion/styled';
import {
  Divider,
  FormControl,
  InputLabel,
  ListSubheader,
  MenuItem,
  Select as MUISelect,
  SelectProps,
} from '@mui/material';
import React from 'react';

type Props = SelectProps & {
  value: any;
  id: string;
  label: string;
  listItems: any[];
  disabled?: boolean;
  primaryOptionsList?: any[];
  needsTranslation?: boolean;
  primaryNeedsTranslation?: boolean;
};

interface OptionProps {
  children: React.ReactNode;
  value: string | number;
}

const SelectContainer = styled(FormControl)`
  fieldset legend span {
    opacity: 1;
  }

  fieldset legend {
    height: 18px;
  }

  .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline {
    color: rgba(0, 0, 0, 0.54);
  }
`;

const StyledListSubheader = styled(ListSubheader)`
  color: black;
  font-weight: bold;
`;

const StyledInputLabel = styled(InputLabel)`
  color: rgba(0, 0, 0, 0.54);
  background: white;
  border: 5px solid white;
`;

const Select: React.FC<Props> = ({
  value,
  onChange,
  label,
  id,
  listItems,
  primaryOptionsList,
  error,
  needsTranslation = false,
  disabled,
}) => {
  const Option: React.FC<OptionProps> = (props) => {
    return <MenuItem {...props} />;
  };

  return (
    <>
      <div style={{ height: '8px' }} />
      <SelectContainer error={error} disabled={disabled}>
        <StyledInputLabel id={id}>{label}</StyledInputLabel>
        <MUISelect
          value={value || ''}
          onChange={onChange}
          labelId={id}
          id={id}
          fullWidth
          placeholder={label}
          data-testid={`select-${id}`}
        >
          {primaryOptionsList && <Divider />}
          <StyledListSubheader>{label}</StyledListSubheader>
          {listItems.map((option) => (
            <Option key={option.id} value={option.id}>
              {needsTranslation ? `${option.name}` : option.name}
            </Option>
          ))}
        </MUISelect>
      </SelectContainer>
      <div style={{ height: '16px' }} />
    </>
  );
};

export default Select;
