import { AppStore } from 'src/redux';

export const getJWTToken = () => {
  const { auth } = AppStore.getState();

  return auth.token;
};

export const getJWTRefreshToken = () => {
  const { auth } = AppStore.getState();

  return auth.refresh_token;
};

export const getTokenExpireTime = () => {
  const { auth } = AppStore.getState();

  return auth?.expires_in;
};
