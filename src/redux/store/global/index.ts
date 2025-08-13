// import { globalStateSlice } from './global.reducer';
import globalReducer from './global-reducer';
import { loadingStarted, loadingFinished, setErrorMessage, closeErrorDialog } from './global-reducer';

export { loadingStarted, loadingFinished, setErrorMessage, closeErrorDialog };
export default globalReducer;
