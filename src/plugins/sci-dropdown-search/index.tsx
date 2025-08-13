import { Autocomplete, TextField, CircularProgress } from '@mui/material';
import axios from 'axios';
import { useEffect, useRef, useState } from 'react';
import { Controller, Control } from 'react-hook-form';

type DropDownSearchProps = {
  base_url: string;
  setValue: React.Dispatch<React.SetStateAction<any>>;
  optionLabel: string;
  keyValue: string;
  label: string;
  optional?: object;
  name?: string;
  control?: Control<any>;
  property?: string;
};

const SCIDropDownSearch = ({
  base_url,
  setValue,
  optionLabel,
  // keyValue,
  label,
  optional,
  name,
  control,
  property,
}: DropDownSearchProps) => {
  const [options, setOptions] = useState<any[]>([]);
  const [inputValue, setInputValue] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const axiosInstance = axios.create({ baseURL: base_url });
  const abortControllerRef = useRef<AbortController | null>(null);

  const getData = async (query: string) => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;

    setLoading(true);
    try {
      const response = await axiosInstance.get('/search', {
        params: {
          q: query,
          ...optional,
        },
        signal: controller.signal,
      });
      setOptions(response.data);
    } catch (error: any) {
      if (axios.isCancel(error)) {
        console.error('Request canceled:', error.message);
      } else if (error.name === 'CanceledError') {
        console.error('Fetch aborted');
      } else {
        console.error('Error fetching data:', error);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (inputValue) {
      getData(inputValue);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inputValue]);

  const renderAutocomplete = (onChange: any, _value: any) => (
    <Autocomplete
      filterOptions={(x) => x}
      onChange={(_event, newValue) => {
        setValue && setValue(newValue ? (property ? newValue[property] : newValue) : null);
        onChange(newValue ? (property ? newValue[property] : newValue) : null);
      }}
      inputValue={inputValue}
      onInputChange={(_event, newInputValue) => setInputValue(newInputValue)}
      options={options}
      isOptionEqualToValue={(_option, _value) => true}
      getOptionLabel={(option) => option[optionLabel]}
      loading={loading}
      renderInput={(params) => (
        <TextField
          {...params}
          label={label}
          InputProps={{
            ...params.InputProps,
            endAdornment: (
              <>
                {loading ? <CircularProgress color="inherit" size={20} /> : null}
                {params.InputProps.endAdornment}
              </>
            ),
          }}
        />
      )}
    />
  );

  if (name && control) {
    return (
      <Controller
        name={name}
        control={control}
        render={({ field: { onChange, value } }) => renderAutocomplete(onChange, value)}
      />
    );
  } else {
    return renderAutocomplete(() => null, null);
  }
};

export default SCIDropDownSearch;
