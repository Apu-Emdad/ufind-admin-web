import { AxiosError, AxiosInstance, AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import axios from 'axios';

import { AppStore } from '../redux';
import { loadingFinished, loadingStarted } from '../redux/store/global';

import { getJWTToken, getJWTRefreshToken, getTokenExpireTime } from 'src/utils/get-jwt-tokens';

import { setAuthData } from 'src/redux/store/auth/admin-auth-reducer';

import { SetErrorMessage } from 'src/utils/set-error-message';

import { EnvConf as environment } from 'src/environments/index';
import { SetSnackbarMessage } from 'src/utils/set-snackbar-message';
/**
 *
 * @instruction
 * If global store is not used for loading,
 * Appstore.dispatch(loadingStarted()) / Appstore.dispatch(loadingFinished()) can be removed
 */
const configAuthorizationHeader = (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
  if (getJWTToken() === null) return config;

  config.headers.Authorization = `Bearer ${getJWTToken()}`;

  return config;
};

const onRequest = (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
  AppStore.dispatch(loadingStarted());

  const updatedConfig = configAuthorizationHeader(config);
  return updatedConfig;
};

const onRequestError = (error: AxiosError): Promise<AxiosError> => {
  AppStore.dispatch(loadingFinished());

  return Promise.reject(error);
};

const onResponse = (response: AxiosResponse): AxiosResponse => {
  AppStore.dispatch(loadingFinished());
  if (response.config.method?.toUpperCase() !== 'GET') {
    SetSnackbarMessage(response);
  }
  return response;
};

const onResponseError = async (error: AxiosError): Promise<AxiosError | void> => {
  AppStore.dispatch(loadingFinished());

  const originalRequest = error?.config as InternalAxiosRequestConfig & { _retry?: boolean };

  const tokenExpectedExpireTime = getTokenExpireTime() as number;
  const currentTime = new Date().getTime() / 1000;
  const tokenExpired = currentTime > tokenExpectedExpireTime ? true : false;

  if (tokenExpired) {
    if (originalRequest) originalRequest._retry = true;
    console.info('Executing refresh token====>');

    const refresh_token_value = getJWTRefreshToken();
    const res = await axios.post(`${environment.config.HostUrl}${environment.config.ApiPath}refresh-token`, {
      refresh_token: refresh_token_value,
      user_id: 0,
    });

    AppStore.dispatch(setAuthData(res.data.data));
    originalRequest.headers['Authorization'] = `Bearer ${res.data.data.token}`;
    return axios(originalRequest);
  }

  if (error?.response?.status === 403 || error?.response?.status === 401) {
    // return back from where it was routed
    if ((error?.response?.data as any)?.translate_code === 'USER.NOT_LOGIN' && window.location.pathname !== '/login') {
      SetErrorMessage(error);
    }
    // history.back();
    return;
  }
  if (window.location.pathname !== '/login') {
    console.log('error: ', error);
    SetErrorMessage(error);
  }

  return Promise.reject(error);
};

export function setupInterceptorsTo(axiosInstance: AxiosInstance): AxiosInstance {
  axiosInstance.interceptors.request.use(onRequest, onRequestError);
  axiosInstance.interceptors.response.use(onResponse, onResponseError);
  return axiosInstance;
}
