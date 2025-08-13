import { useEffect, useState } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Box, Typography, Grid, Container } from '@mui/material';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';
import { I18nLocaleService } from '../i18n-locale-service';
import { ResourceURLList } from 'src/utils/resource-url-list';
import { AppStore } from 'src/redux';
import I18nLocaleOptions from './i18n-locale-options';
import { LANGUAGE_LIST } from 'src/utils/language-list';
import {
  UCreateContainerCard,
  UCreateContainerHeaderContent,
  UCreateFieldSection,
  UCreateInputField,
  UCreateSaveBtn,
  UCreateSelectFormControl,
} from 'src/components/u-commons';
import React from 'react';
import UDataTable from 'src/components/u-data-table';
import { HeadCell } from 'src/shared/models/u-data-table.model';

interface IFormInput {
  title: string;
  lang_key: string;
}

const I18nLocaleUpdate = () => {
  const iLocaleService = new I18nLocaleService();
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const lang_key_value = searchParams.get('lang_key');

  const appStore = AppStore.getState();
  // get ilocale option add
  const allowedMenus = appStore.commonMenus.list;
  const i18nLocaleOptionPermissions = allowedMenus.filter(
    (item) => item.router_link == `/admin/${ResourceURLList.settings.locale_option}`,
  );

  const [openSnackbar, setOpenSnackbar] = useState(false);
  const handleSnackbarClose = () => {
    setOpenSnackbar(false);
  };

  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset,
  } = useForm<IFormInput>();

  const languageChange = watch('lang_key');

  const [i18LocaleItem, seti18nLocaleItem] = useState<any>(null);

  const onSubmit: SubmitHandler<IFormInput> = async (data: any) => {
    const res = await iLocaleService.update(data, i18LocaleItem.id);
    reset(res.data.data as IFormInput);
    if (res.data.statusCode === 200) {
      setOpenSnackbar(true);
      setTimeout(() => {
        setOpenSnackbar(false);
        navigate(`/admin/${ResourceURLList.settings.i18n_locale}`);
      }, 3000);
    }
  };

  const changeSelectedLanguage = (lan: string) => {
    setSelectedLanguage(lan);
  };

  useEffect(() => {
    setSelectedLanguage(lang_key_value as string);
  }, [lang_key_value]);

  useEffect(() => {
    changeSelectedLanguage(languageChange);
  }, [languageChange]);

  useEffect(() => {
    const findLocale = async () => {
      const response = await iLocaleService.findOne(id, lang_key_value as string);
      const data: any = response.data.data;
      reset({ ...data });
      seti18nLocaleItem(data);
      setLocaleOptions((data as any)?.options);
    };

    if (id && lang_key_value) {
      findLocale();
    }
  }, [id, lang_key_value]);

  const [localeOptions, setLocaleOptions] = useState<Array<any>>([]);

  const headCells: HeadCell[] = [
    {
      id: 'sn',
      numeric: true,
      disablePadding: true,
      label: 'SN',
    },
    {
      id: 'key',
      numeric: true,
      disablePadding: false,
      label: 'Key',
    },
    {
      id: 'title',
      numeric: true,
      disablePadding: false,
      label: 'Title',
    },
    {
      id: 'lang_key',
      numeric: true,
      disablePadding: false,
      label: 'Lang Key',
    },
    {
      id: 'value',
      numeric: true,
      disablePadding: false,
      label: 'Value',
    },
    {
      id: 'action',
      numeric: true,
      disablePadding: false,
      label: 'Action',
    },
  ];

  return (
    <>
      <Snackbar
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        open={openSnackbar}
        autoHideDuration={6000}
        onClose={handleSnackbarClose}
      >
        <Alert onClose={handleSnackbarClose} severity="success" variant="filled" sx={{ width: '100%' }}>
          I8Locale Updated Successfully.
        </Alert>
      </Snackbar>

      <Container>
        <Grid container>
          <Grid item md={12}>
            <React.Fragment>
              <UCreateContainerHeaderContent>
                <UCreateContainerHeaderContent>
                  <Typography variant="h2">I18nLocale</Typography>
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
                    <Box>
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
                    </Box>
                  </Grid>
                </Grid>

                <Grid container spacing={2} sx={{ justifyContent: 'flex-end', marginTop: '20px' }}>
                  <Grid item md={4}>
                    <UCreateSaveBtn onClick={handleSubmit(onSubmit)} sx={{ mr: 1 }} fullWidth>
                      Update
                    </UCreateSaveBtn>
                  </Grid>

                  {i18nLocaleOptionPermissions.length > 0 && i18nLocaleOptionPermissions[0]?.can_add ? (
                    <Grid item md={4}>
                      <Box sx={{ marginLeft: '15px' }}>
                        <Link
                          to={`/admin/${ResourceURLList.settings.locale_option}/create?parent_locale=${i18LocaleItem?.key}&lng=${selectedLanguage}`}
                        >
                          <UCreateSaveBtn fullWidth variant="contained" sx={{ a: { color: '#FFF' } }}>
                            Add option
                          </UCreateSaveBtn>
                        </Link>
                      </Box>
                    </Grid>
                  ) : null}
                </Grid>
              </UCreateContainerCard>
            </React.Fragment>
          </Grid>

          {localeOptions?.length > 0 ? (
            <Grid container sx={{ marginTop: '20px' }}>
              <Grid item md={12}>
                <UDataTable title="I18Locale Option List" headerCells={headCells} tableData={localeOptions}>
                  <I18nLocaleOptions
                    permissions={i18nLocaleOptionPermissions?.length > 0 ? i18nLocaleOptionPermissions[0] : {}}
                  />
                </UDataTable>
              </Grid>
            </Grid>
          ) : null}
        </Grid>
      </Container>
    </>
  );
};

export default I18nLocaleUpdate;
