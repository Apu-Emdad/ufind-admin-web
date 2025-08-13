import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';

const I18nLocaleRoute = () => {
  return (
    <Box sx={{ p: 1 }}>
      <Outlet />
    </Box>
  );
};

export default I18nLocaleRoute;
