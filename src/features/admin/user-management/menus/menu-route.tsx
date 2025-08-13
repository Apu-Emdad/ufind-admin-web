import { Box } from '@mui/material';
import { Outlet } from 'react-router';

const MenuRoute = () => {
  return (
    <Box sx={{ p: 1 }}>
      <Outlet />
    </Box>
  );
};

export default MenuRoute;
