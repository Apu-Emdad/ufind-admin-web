import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';

const I18nLocaleOptionRoute = () => {
  return (
    <Box sx={{ p: 1 }}>
      <Outlet />
    </Box>
  );
};

export default I18nLocaleOptionRoute;
