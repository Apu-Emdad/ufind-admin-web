import { createAsyncThunk } from '@reduxjs/toolkit';
import { AdminAuthService } from 'src/features/admin/auth/admin-auth-service';
import { User } from 'src/shared/models/auth.model';
import { setAuthData, removeAuthData } from './admin-auth-reducer';
import { HTTP_STATUS } from 'src/constants/http-status-codes';
import { AppStore } from 'src/redux';

class AuthAction {
  private _store = AppStore;

  login(userData: User) {
    return this._store.dispatch(
      createAsyncThunk('auth/userLogin', async (_, thunkAPI) => {
        const response = await AdminAuthService.login(userData);

        if (response.status === HTTP_STATUS.CREATED) {
          thunkAPI.dispatch(setAuthData(response.data.data));

          return response.data;
        }

        return;
      }),
    );
  }

  logout() {
    return this._store.dispatch(removeAuthData(null));
  }
}

const authActions = new AuthAction();

export { authActions };
