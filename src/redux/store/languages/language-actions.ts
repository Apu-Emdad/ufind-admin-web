import { createAsyncThunk } from '@reduxjs/toolkit';
import { HTTP_STATUS } from 'src/constants/http-status-codes';
import { languageService } from 'src/features/admin/languages/redux/language-service';
import { setLanguageList, setI18nLocaleList } from './language-reducer';
import BaseAction from 'src/shared/actions/base-action';

class LanguageAction extends BaseAction<any> {
  constructor() {
    super('language', languageService as any, setLanguageList);
  }

  getI18nLocaleList() {
    return this._store.dispatch(
      createAsyncThunk('language/getI18nLocaleList', async (_, thunkAPI) => {
        const response = await languageService.geti18n();

        if (response.status === HTTP_STATUS.OK) {
          thunkAPI.dispatch(setI18nLocaleList(response.data.data));
          return response.data;
        }
        return;
      }),
    );
  }
}

const languageActions = new LanguageAction();

export { languageActions };
