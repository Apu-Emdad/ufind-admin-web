import { useEffect, useState } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { useParams } from 'react-router-dom';

import { Typography, Grid, Container } from '@mui/material';
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';

import {
  UCreateContainerCard,
  UCreateContainerHeaderContent,
  UCreateFieldSection,
  UCreateInputField,
  UCreateSaveBtn,
} from 'src/components/u-commons';
import React from 'react';
import { I18nLocaleOptionService } from '../i18n-locale-option-service';

interface IFormInput {
  title: string;
  lang_key: string;
  key: string;
  value: string;
}

const I18nLocaleOptionUpdate = () => {
  const iLocaleOptionService = new I18nLocaleOptionService();
  const { id } = useParams();

  const [openSnackbar, setOpenSnackbar] = useState(false);
  const handleSnackbarClose = () => {
    setOpenSnackbar(false);
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<IFormInput>();

  const [i18LocaleOptionItem, seti18nLocaleOptionItem] = useState<any>(null);

  const onSubmit: SubmitHandler<IFormInput> = async (data: any) => {
    const res = await iLocaleOptionService.update(data, i18LocaleOptionItem.id);
    reset(res.data.data as IFormInput);
    if (res.data.statusCode === 200) {
      setOpenSnackbar(true);
      setTimeout(() => {
        setOpenSnackbar(false);
        history.back();
      }, 3000);
    }
  };

  useEffect(() => {
    const findLocale = async () => {
      const response = await iLocaleOptionService.findOne(id);
      const data: any = response.data.data;
      reset({ ...data });
      seti18nLocaleOptionItem(data);
    };

    if (id) {
      findLocale();
    }
  }, [id]);

  return (
    <>
      <Snackbar
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        open={openSnackbar}
        autoHideDuration={6000}
        onClose={handleSnackbarClose}
      >
        <Alert onClose={handleSnackbarClose} severity="success" variant="filled" sx={{ width: '100%' }}>
          I8Locale Option Updated Successfully.
        </Alert>
      </Snackbar>

      <Container>
        <Grid container>
          <Grid item md={12}>
            <React.Fragment>
              <UCreateContainerHeaderContent>
                <UCreateContainerHeaderContent>
                  <Typography variant="h2">I18nLocale Option</Typography>
                  <Typography variant="h4">Update</Typography>
                </UCreateContainerHeaderContent>
              </UCreateContainerHeaderContent>

              <UCreateContainerCard>
                <Grid container spacing={2}>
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
                        placeholder="sinhala_key"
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
                        placeholder="ex: 1"
                        variant="outlined"
                        sx={{ width: '100%' }}
                        {...register('value', { required: 'value is required' })}
                      />

                      {errors.value && <Alert severity="error">{errors.value.message}</Alert>}
                    </UCreateFieldSection>
                  </Grid>
                </Grid>

                <Grid container spacing={2} sx={{ justifyContent: 'flex-end', marginTop: '20px' }}>
                  <Grid item md={4}>
                    <UCreateSaveBtn onClick={handleSubmit(onSubmit)} sx={{ mr: 1 }} fullWidth>
                      Update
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

export default I18nLocaleOptionUpdate;
