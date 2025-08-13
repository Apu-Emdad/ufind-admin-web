import { Link, useLocation } from 'react-router-dom';
import { Box, Container, Grid, IconButton, MenuItem, Select } from '@mui/material';
import { AdminTitle, AdminTitleContainer, CreateSearchBox } from 'src/components/admin-title-box';
import { SearchOutlined } from '@mui/icons-material';
import { useAccess } from 'src/layouts/acl';
import I18nLocaleTable from './components/i18n-locale-table';
import { I18nLocaleService } from './i18n-locale-service';
import { useEffect, useState } from 'react';
import { LANGUAGE_LIST } from 'src/utils/language-list';
import {
  UCreateFieldSection,
  UCreateSaveBtn,
  UCreateSelectFormControl,
  USearchInputFiled,
} from 'src/components/u-commons';
import { NoDataFound } from 'src/components/no-data-found';
import UDataTable from 'src/components/u-data-table';
import { HeadCell } from 'src/shared/models/u-data-table.model';

const I18nLocale = () => {
  const { acl } = useAccess();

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
      id: 'action',
      numeric: true,
      disablePadding: false,
      label: 'Action',
    },
  ];

  const { search } = useLocation(); // Access the query string
  const query = new URLSearchParams(search);
  const lng = query.get('lng');

  const ilocaleService = new I18nLocaleService();

  const [iLocaleList, setILocaleList] = useState<any[]>([]);

  const [selectedLanguage, setSelectedLangugae] = useState<string>(lng ?? 'en');

  useEffect(() => {
    const callService = async () => {
      const res = await ilocaleService.get(selectedLanguage);
      setILocaleList(res?.data?.data as any[]);
    };
    handleLanguageChange();
    callService();
  }, [selectedLanguage]);

  const handleLanguageChange = () => {
    // Update the URL manually
    const newUrl = `${window.location.pathname}?lng=${selectedLanguage}`;
    window.history.pushState(null, '', newUrl);
  };

  return (
    <Box sx={{ p: 1 }}>
      <Container>
        <Grid container spacing={2}>
          <Grid item md={12} xs={12}>
            <AdminTitleContainer sx={{ display: 'flex', justifyContent: 'space-between', columnGap: '10px' }}>
              <AdminTitle variant="h5"></AdminTitle>
              <CreateSearchBox>
                {acl?.can_add ? (
                  <Link to="./create">
                    <UCreateSaveBtn variant="contained">Create New I18Locale (+)</UCreateSaveBtn>
                  </Link>
                ) : null}

                <USearchInputFiled
                  variant="outlined"
                  placeholder="Search..."
                  InputProps={{
                    endAdornment: (
                      <IconButton>
                        <SearchOutlined />
                      </IconButton>
                    ),
                  }}
                />
              </CreateSearchBox>
            </AdminTitleContainer>
          </Grid>

          <Grid item md={12} xs={12}>
            <Box sx={{ p: 2, backgroundColor: '#fafafa' }}>
              {iLocaleList?.length > 0 ? (
                <>
                  <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '20px' }}>
                    <UCreateFieldSection sx={{ display: 'flex', flexDirection: 'column', rowGap: '10px' }}>
                      <label htmlFor="">Select Language</label>
                      <UCreateSelectFormControl sx={{ minWidth: '200px' }}>
                        <Select
                          labelId="demo-simple-select-label"
                          id="demo-simple-select"
                          value={selectedLanguage}
                          label="language"
                          onChange={(event) => setSelectedLangugae(event.target.value)}
                        >
                          {LANGUAGE_LIST?.map((language) => {
                            return (
                              <MenuItem key={language?.code} value={language?.code}>
                                {language?.name}
                              </MenuItem>
                            );
                          })}
                        </Select>
                      </UCreateSelectFormControl>
                    </UCreateFieldSection>
                  </Box>

                  {iLocaleList?.length > 0 ? (
                    <UDataTable title="I18Locale List" headerCells={headCells} tableData={iLocaleList}>
                      <I18nLocaleTable />
                    </UDataTable>
                  ) : null}
                </>
              ) : (
                <NoDataFound listTitle="I18nLocale List" />
              )}
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default I18nLocale;
