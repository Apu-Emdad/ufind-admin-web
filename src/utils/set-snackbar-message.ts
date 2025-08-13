import { AppStore } from 'src/redux';
import { setSnackbarMessage } from 'src/redux/store/global/global-reducer';

export const SetSnackbarMessage = (response: any) => {
  const { config, data } = response;
  const publishStatus = config.headers?.publish_status;
  const method = config?.method?.toUpperCase();
  let message = data?.message;

  console.log('method', method);

  if (method === 'POST') {
    message = message || 'The record has been created successfully';
  } else if (method === 'PUT') {
    console.log('publishStatus', publishStatus);
    if (publishStatus) {
      message = publishStatus === 'PUBLISHED' ? 'The record has been published' : 'The record has been unpublished';
    } else {
      message = message || 'The record has been updated';
    }
  } else if (method === 'DELETE') {
    message = message || 'The record has been deleted';
  }

  if (message) {
    AppStore.dispatch(setSnackbarMessage(message));
  }
};
