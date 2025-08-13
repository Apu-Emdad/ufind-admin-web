import { useEffect, useState } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';

import { Typography, Grid, Container } from '@mui/material';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';

import { I18nLocaleService } from '../i18n-locale-service';
import { LANGUAGE_LIST } from 'src/utils/language-list';
import React from 'react';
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

interface IFormInput {
  title: string;
  lang_key: string;
  key: string;
  value: string;
}

const I18nLocaleCreate = () => {
  const iLocaleService = new I18nLocaleService();

  const [openSnackbar, setOpenSnackbar] = useState(false);
  const handleSnackbarClose = () => {
    setOpenSnackbar(false);
  };

  const [selectedLanguage, setSelectedLanguage] = useState<string>('en');

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset,
  } = useForm<IFormInput>();

  const languageChange = watch('lang_key');

  const onSubmit: SubmitHandler<IFormInput> = async (data: any) => {
    const res = await iLocaleService.create(data);
    reset({ title: '' });
    if (res.data.statusCode === 201) {
      setOpenSnackbar(true);
      setTimeout(() => {
        setOpenSnackbar(false);
      }, 3000);
    }
  };

  const changeSelectedLanguage = (lan: string) => {
    setSelectedLanguage(lan);
  };

  useEffect(() => {
    changeSelectedLanguage(languageChange);
  }, [languageChange]);

  return (
    <>
      <Snackbar
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        open={openSnackbar}
        autoHideDuration={6000}
        onClose={handleSnackbarClose}
      >
        <Alert onClose={handleSnackbarClose} severity="success" variant="filled" sx={{ width: '100%' }}>
          I8Locale Created Successfully.
        </Alert>
      </Snackbar>

      <Container>
        <Grid container>
          <Grid item md={12}>
            <React.Fragment>
              <UCreateContainerHeaderContentParent sx={{ marginTop: '20px' }}>
                <UCreateContainerHeaderContent>
                  <BackButton URL={`/admin/settings/i18n-locale`} />
                </UCreateContainerHeaderContent>

                <UCreateContainerHeaderContent>
                  <Typography variant="h2">I18n Locale</Typography>
                  <Typography variant="h4">Create New</Typography>
                </UCreateContainerHeaderContent>
              </UCreateContainerHeaderContentParent>

              <UCreateContainerCard>
                <Grid container spacing={2} sx={{ rowGap: '10px' }}>
                  <Grid item md={6}>
                    <UCreateFieldSection>
                      <label htmlFor="">Title</label>
                      <UCreateInputField
                        placeholder="sinhala"
                        variant="outlined"
                        sx={{ width: '100%' }}
                        {...register('title', { required: 'title is required' })}
                      />

                      {errors.title && <Alert severity="error">{errors.title.message}</Alert>}
                    </UCreateFieldSection>
                  </Grid>

                  <Grid item md={6}>
                    <UCreateFieldSection>
                      <label htmlFor="">Key</label>
                      <UCreateInputField
                        placeholder="key"
                        variant="outlined"
                        sx={{ width: '100%' }}
                        {...register('key', { required: 'key is required' })}
                      />

                      {errors.key && <Alert severity="error">{errors.key.message}</Alert>}
                    </UCreateFieldSection>
                  </Grid>

                  <Grid item md={6}>
                    <UCreateFieldSection>
                      <label htmlFor="">Value</label>
                      <UCreateInputField
                        placeholder="value"
                        variant="outlined"
                        sx={{ width: '100%' }}
                        {...register('value')}
                      />

                      {errors.value && <Alert severity="error">{errors.value.message}</Alert>}
                    </UCreateFieldSection>
                  </Grid>

                  <Grid item md={6}>
                    <UCreateFieldSection>
                      <label htmlFor="">Language</label>

                      <UCreateSelectFormControl fullWidth>
                        <Select
                          labelId="demo-simple-select-label"
                          id="demo-simple-select"
                          value={selectedLanguage}
                          label="language"
                          // onChange={(event) => changeSelectedLanguage(event.target.value)}
                          aria-invalid={errors?.lang_key ? 'true' : 'false'}
                          {...register('lang_key', { required: true })}
                        >
                          {LANGUAGE_LIST?.map((language: any) => {
                            return (
                              <MenuItem key={language?.code} value={language?.code}>
                                {language?.name}
                              </MenuItem>
                            );
                          })}
                        </Select>

                        {errors.lang_key?.type === 'required' && <Alert severity="error">Language is required</Alert>}
                      </UCreateSelectFormControl>
                    </UCreateFieldSection>
                  </Grid>
                </Grid>

                <Grid container spacing={2} sx={{ justifyContent: 'flex-end', marginTop: '20px' }}>
                  <Grid item md={3}>
                    <UCreateSaveBtn onClick={handleSubmit(onSubmit)} sx={{ mr: 1 }} fullWidth>
                      Save
                    </UCreateSaveBtn>
                  </Grid>
                </Grid>
              </UCreateContainerCard>
            </React.Fragment>
          </Grid>
        </Grid>
      </Container>
    </>
  );
};

export default I18nLocaleCreate;
