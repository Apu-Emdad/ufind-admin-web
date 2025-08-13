import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';

const DsDivisionRoute = () => {
  return (
    <Box sx={{ p: 1 }}>
      <Outlet />
    </Box>
  );
};

export default DsDivisionRoute;
