import { useState } from 'react';
import { Box, Button, Container, Grid, Snackbar, Typography, styled } from '@mui/material';
import { useForm, SubmitHandler } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { AppDispatch } from 'src/redux';
import { useNavigate } from 'react-router-dom';
import { authActions } from 'src/redux/store/auth/admin-auth-actions';

import { InputTextField } from 'src/components/u-commons';

import bgImage from 'src/assets/images/static/login-bg.png';
import eyeIcon from 'src/assets/images/static/awesome-eye.svg';
import lockIcon from 'src/assets/images/static/padlock.svg';
import logo from 'src/assets/images/static/u-find-logo.svg';
import userIcon from 'src/assets/images/static/user-icon.svg';

import Alert from '@mui/material/Alert';

type FormValues = {
  username: string;
  password: string;
};

enum passwordTypes {
  text = 'text',
  password = 'password',
}

const LoginForm = () => {
  const dispatch = useDispatch<AppDispatch>();

  const navigate = useNavigate();
  const [isSignInProcessing, setIsSignInProcessing] = useState<boolean>(false);

  const [isSignInError, setIsSignInError] = useState<boolean>(false);
  const [signInErrorMsg, setSignInErrorMsg] = useState<string>('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>();

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsSignInProcessing(true);
    setIsSignInError(false);

    const response = await dispatch<any>(
      authActions.login({
        rememberMe: false,
        ...data,
      }),
    );

    if (response && response?.payload?.status) {
      setIsSignInProcessing(false);
      setOpenSnackbar(true);

      setTimeout(() => {
        navigate('/admin');
      }, 2000);
    }

    if (response && response?.error) {
      setIsSignInProcessing(false);
      setIsSignInError(true);
      setSignInErrorMsg('Invalid user or password');
    }
  };

  const [passwordType, setPasswordType] = useState<passwordTypes>(passwordTypes.password);
  const handlePasswordTypeChange = () => {
    if (passwordType === passwordTypes.password) {
      setPasswordType(passwordTypes.text);
      return;
    }
    setPasswordType(passwordTypes.password);
  };

  const [openSnackbar, setOpenSnackbar] = useState<boolean>(false);
  const handleSnackbarClose = () => {
    setOpenSnackbar(false);
  };

  return (
    <Container>
      <Snackbar
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        open={openSnackbar}
        autoHideDuration={6000}
        onClose={handleSnackbarClose}
      >
        <Alert onClose={handleSnackbarClose} severity="success" variant="filled" sx={{ width: '100%' }}>
          Login Succesfully done..you will be redirected to dashboard
        </Alert>
      </Snackbar>

      <BgImg src={bgImage} />
      <Grid container justifyContent={'center'}>
        <Grid item md={4}>
          <LoginFormSection action="" onSubmit={handleSubmit(onSubmit)}>
            <WelcomeHeader>
              <WelcomeHeaderTop>
                <img className="logo-img" src={logo} alt="U Find Logo" />
                <Box className="welcome-note">
                  <Typography className="title-text">U FIND</Typography>
                  <Typography className="sub-title-text">Welfare Benefits Board</Typography>
                </Box>
              </WelcomeHeaderTop>
              <Typography className="welcome-text">Welcome Back!</Typography>
            </WelcomeHeader>

            <Box sx={{ display: 'flex', flexDirection: 'column', rowGap: '20px' }}>
              {isSignInProcessing ? (
                <Alert variant="outlined" severity="success">
                  Please wait...Your authentication is in process
                </Alert>
              ) : null}

              {isSignInError ? (
                <Alert variant="outlined" severity="error">
                  {signInErrorMsg}
                </Alert>
              ) : null}
              <FormInputParent>
                <FormInputIconSection>
                  <FormInputIconParent>
                    <img src={userIcon} alt="user icon" />
                  </FormInputIconParent>
                </FormInputIconSection>
                <UFormInputFieldSection>
                  <label htmlFor="">Your username</label>
                  <InputTextField
                    placeholder="username"
                    variant="outlined"
                    sx={{ width: '100%' }}
                    {...register('username', { required: 'username is required' })}
                  />
                </UFormInputFieldSection>
              </FormInputParent>

              {errors.username && <Alert severity="error">{errors.username.message}</Alert>}

              <FormInputParent>
                <FormInputIconSection>
                  <FormInputIconParent>
                    <img src={lockIcon} alt="" />
                  </FormInputIconParent>
                </FormInputIconSection>
                <UFormInputFieldSection>
                  <label htmlFor="">Password</label>
                  <div className="input-with-icon">
                    <InputTextField
                      variant="outlined"
                      type={passwordType}
                      placeholder="Enter your password"
                      sx={{ width: '100%' }}
                      {...register('password', { required: 'password is required' })}
                    />
                    <img src={eyeIcon} alt="" onClick={handlePasswordTypeChange} />
                  </div>
                </UFormInputFieldSection>
              </FormInputParent>

              {errors.password && <Alert severity="error">{errors.password.message}</Alert>}
            </Box>
            <Box sx={{ my: '1rem' }}>
              <Grid container>
                <Grid item xs={6}>
                  <Box sx={{ display: 'flex', alignItems: 'center', columnGap: '10px' }}>
                    <input type="checkbox" />
                    <RememberTypography variant="body1">Remember me</RememberTypography>
                  </Box>
                </Grid>
                <Grid item xs={6}>
                  <RememberTypography variant="body1" sx={{ textAlign: 'right' }}>
                    Forgot Password
                  </RememberTypography>
                </Grid>
              </Grid>
            </Box>
            <Box sx={{ textAlign: 'center', display: 'flex', justifyContent: 'center' }}>
              <LoginBtn
                disabled={isSignInProcessing ? true : false}
                variant="contained"
                color="success"
                type="submit"
                fullWidth
              >
                Log In
              </LoginBtn>
            </Box>
          </LoginFormSection>
        </Grid>
      </Grid>
    </Container>
  );
};

const RememberTypography = styled(Typography)`
  font-size: 14px;
  color: #222221;
  line-height: 20px;
`;

const FormInputParent = styled('div')`
  border: 1px solid #186ade;
  border-radius: 15px;
  padding: 12px;
  display: flex;
  column-gap: 12px;
`;

const FormInputIconSection = styled('div')`
  // width: 20%;
`;

export const UFormInputFieldSection = styled('div')`
  label {
    margin: 0;
    font-size: 16px;
    font-weight: bold;
    color: #1c2e40;
    line-height: 24px;
    text-align: left;
  }

  .input-with-icon {
    display: flex;
    align-items: center;
  }
`;

const FormInputIconParent = styled('div')`
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: transparent linear-gradient(0deg, #ffffff 0%, #f9d1ce 100%, #ed9892 100%) 0% 0% no-repeat padding-box;

  img {
    width: 20px;
  }
`;

const WelcomeHeaderTop = styled(Box)`
  display: flex;
  column-gap: 10px;

  .logo-img {
    width: 45px;
    height: 50px;
  }

  .welcome-note {
    display: flex;
    flex-direction: column;

    .title-text {
      font-size: 32px;
      color: #172b4d;
      line-height: 34px;
      text-align: left;
      font-weight: bold;
    }
    .sub-title-text {
      font-size: 14px;
      line-height: 20px;
      color: #172b4d;
      text-align: left;
      font-weight: normal;
    }
  }
`;

const WelcomeHeader = styled('div')`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 45px;

  .welcome-text {
    font-size: 28px;
    text-align: left;
    line-height: 34px;
    font-weight: 600;
    color: #1c2e40;
  }
`;

const LoginBtn = styled(Button)`
  background: #186ade;
  border-radius: 10px;
  min-width: 220px;
  height: 45px;
  display: flex;
  align-items: center;
  transition: 0.5s;

  &:hover {
    background: #186ade;
  }
`;

const LoginFormSection = styled('form')`
  background: #fff;
  border: 1px solid #dadada;
  box-shadow: 0px 3px 6px #00000029;
  padding: 30px 40px 60px 40px;
  border-radius: 10px;
`;

const BgImg = styled('img')`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
`;

export default LoginForm;
