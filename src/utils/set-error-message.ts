import { AxiosError } from 'axios';
import { AppStore } from 'src/redux';
import { setErrorMessage } from 'src/redux/store/global/global-reducer';

export const SetErrorMessage = (error: AxiosError) => {
  const message = (error?.response?.data as any)?.message;

  AppStore.dispatch(setErrorMessage(message));
};
