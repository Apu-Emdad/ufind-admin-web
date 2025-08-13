import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';

const PageRoute = () => {
  return (
    <Box sx={{ p: 1 }}>
      <Outlet />
    </Box>
  );
};

export default PageRoute;
