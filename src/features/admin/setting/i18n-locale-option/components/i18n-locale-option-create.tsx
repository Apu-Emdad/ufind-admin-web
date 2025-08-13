import { useEffect, useState } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';

import { Typography, Grid, Container } from '@mui/material';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';
import { I18nLocaleOptionService } from '../i18n-locale-option-service';
import { useLocation } from 'react-router-dom';
// import { ResourceURLList } from 'src/utils/resource-url-list';
import { LANGUAGE_LIST } from 'src/utils/language-list';
import {
  UCreateContainerCard,
  UCreateContainerHeaderContent,
  UCreateContainerHeaderContentParent,
  UCreateFieldSection,
  UCreateInputField,
  UCreateSaveBtn,
  UCreateSelectFormControl,
} from 'src/components/u-commons';
import React from 'react';
import { BackButton } from 'src/components/back-button';

interface IFormInput {
  title: string;
  lang_key: string;
  key: string;
  value: string;
  i18n_locale_key: string;
}

const I18nLocaleOptionCreate = () => {
  const iLocaleOptionService = new I18nLocaleOptionService();

  const [openSnackbar, setOpenSnackbar] = useState(false);
  const handleSnackbarClose = () => {
    setOpenSnackbar(false);
  };

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const parent_locale = queryParams.get('parent_locale');
  const parent_lng = queryParams.get('lng');

  // const navigate = useNavigate();

  const [selectedLanguage, setSelectedLanguage] = useState<string>('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset,
  } = useForm<IFormInput>();

  const languageChange = watch('lang_key');

  const onSubmit: SubmitHandler<IFormInput> = async (data: any) => {
    const updatedData = {
      ...data,
      i18n_locale_key: parent_locale,
    };

    const res = await iLocaleOptionService.create(updatedData, selectedLanguage as string);
    reset({ title: '' });
    if (res.data.statusCode === 201) {
      setOpenSnackbar(true);
      setTimeout(() => {
        setOpenSnackbar(false);
        // navigate(`/admin/${ResourceURLList.settings.i18n_locale}/edit/${parent_locale}`);
      }, 3000);
    }
  };

  const changeSelectedLanguage = (lan: string) => {
    setSelectedLanguage(lan);
  };

  useEffect(() => {
    changeSelectedLanguage(languageChange);
  }, [languageChange]);

  useEffect(() => {
    setSelectedLanguage(parent_lng as string);
  }, [parent_lng]);

  useEffect(() => {
    reset({ i18n_locale_key: parent_locale as string });
  }, [parent_locale]);

  return (
    <>
      <Snackbar
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        open={openSnackbar}
        autoHideDuration={6000}
        onClose={handleSnackbarClose}
      >
        <Alert onClose={handleSnackbarClose} severity="success" variant="filled" sx={{ width: '100%' }}>
          I8Locale Option Created Successfully.
        </Alert>
      </Snackbar>

      <Container>
        <Grid container>
          <Grid item md={12}>
            <React.Fragment>
              <UCreateContainerHeaderContentParent sx={{ marginTop: '20px' }}>
                <UCreateContainerHeaderContent>
                  <BackButton URL={`/admin/settings/i18n-locale/edit/${parent_locale}?lang_key=${parent_lng}`} />
                </UCreateContainerHeaderContent>

                <UCreateContainerHeaderContent>
                  <Typography variant="h2">I18nLocale Option</Typography>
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
                        placeholder="Value"
                        variant="outlined"
                        sx={{ width: '100%' }}
                        {...register('value', { required: 'Value is required' })}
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

export default I18nLocaleOptionCreate;
