import { Alert, Snackbar } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from 'src/redux';
import { closeSnackbarMessage } from 'src/redux/store/global/global-reducer';

const SnackbarMessage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const message: any = useSelector<RootState>((state) => state?.global?.snackbar?.message);
  const openSnackbar = useSelector<RootState>((state) => state?.global?.snackbar?.snackbarOpened);

  const handleSnackbarClose = () => {
    dispatch(closeSnackbarMessage());
  };

  return (
    <Snackbar
      anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      open={openSnackbar as boolean}
      autoHideDuration={2000}
      onClose={handleSnackbarClose}
    >
      <Alert onClose={handleSnackbarClose} severity="success" variant="filled" sx={{ width: '100%' }}>
        {message}
      </Alert>
    </Snackbar>
  );
};

export default SnackbarMessage;
