import { Box, Grid, IconButton, TextField } from '@mui/material';
import { AdminTitle, AdminTitleContainer, CreateSearchBox } from 'src/components/admin-title-box';
import { SearchOutlined } from '@mui/icons-material';

import I18nLocaleOptionTable from './components/i18n-locale-option-table';

const I18nLocaleOption = () => {
  return (
    <Box sx={{ p: 1 }}>
      <Grid container spacing={2}>
        <Grid item md={12} xs={12}>
          <AdminTitleContainer sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <AdminTitle variant="h5"></AdminTitle>
            <CreateSearchBox>
              <TextField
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
          <Box sx={{ p: 2, backgroundColor: '#fafafa' }}>
            <I18nLocaleOptionTable />
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default I18nLocaleOption;
