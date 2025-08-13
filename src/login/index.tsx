import { Box, styled } from '@mui/material';
import LoginForm from './components/login-form';
import ErrorDialog from 'src/components/error-dialog/error-dialog';
import { Footer } from 'src/components/footer';

const Login = () => {
  const LoginContainer = styled(Box)({
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
  });
  return (
    <LoginContainer>
      <LoginForm />
      <ErrorDialog />
      <Footer />
    </LoginContainer>
  );
};

export default Login;
