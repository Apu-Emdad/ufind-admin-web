import Dialog from '@mui/material/Dialog';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from 'src/redux';
import { closeErrorDialog } from 'src/redux/store/global/global-reducer';
import { DialogTitle } from '@mui/material';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import Button from '@mui/material/Button';
import './style.scss';

export default function ErrorDialog() {
  const dispatch = useDispatch<AppDispatch>();
  const error = useSelector<RootState>((state) => state.global.error.message);
  const isDialogOpened = useSelector<RootState>((state) => state.global.error.dialogOpened);

  const renderSingleError = () => {
    return (
      <ul className="error-list">
        <li>{error as any}</li>
      </ul>
    );
  };

  const renderMultipleError = () => {
    return (
      <ul className="error-list">
        {(error as any)?.map((errorData: any, idx: number) => {
          return (
            <li>
              {idx + 1}. {errorData as any}
            </li>
          );
        })}
      </ul>
    );
  };

  return (
    <Dialog onClose={() => dispatch(closeErrorDialog())} open={isDialogOpened as boolean} className="error-dialog">
      <DialogTitle>Error / Errors Found</DialogTitle>
      <DialogContent>{Array.isArray(error) ? renderMultipleError() : renderSingleError()}</DialogContent>
      <DialogActions>
        <Button onClick={() => dispatch(closeErrorDialog())} className="close-btn">
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
}
