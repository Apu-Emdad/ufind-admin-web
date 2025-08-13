import { Container } from '@mui/material';
import { Outlet } from 'react-router-dom';

const MerchantUserRoute = () => {
  return (
    <Container>
      <Outlet />
    </Container>
  );
};

export default MerchantUserRoute;
