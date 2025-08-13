import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';

const DataCollectorRoute = () => {
  return (
    <Box sx={{ p: 1 }}>
      <Outlet />
    </Box>
  );
};

export default DataCollectorRoute;
