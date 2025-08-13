import { AppStore } from 'src/redux';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { HTTP_STATUS } from 'src/constants/http-status-codes';
import { Active } from 'src/shared/models/base.model';
import BaseService from '../services/base-service';

class BaseAction<T> {
  protected _store = AppStore;
  protected _prefix: string;
  protected _service: BaseService<T> | any;
  protected _setItemList: any;
  protected _setSelectedItem: any;

  constructor(
    prefix: string,
    service: BaseService<T> | undefined,
    setItemList: any,
    setSelectedItem: any = () => Promise.resolve(),
  ) {
    this._prefix = prefix;
    this._service = service;
    this._setItemList = setItemList;
    this._setSelectedItem = setSelectedItem;
  }

  getList() {
    return this._store.dispatch(
      createAsyncThunk(`${this._prefix}/getList`, async (_, thunkAPI) => {
        const response = await this._service.get();

        if (response.status === HTTP_STATUS.OK) {
          thunkAPI.dispatch(this._setItemList(response.data.data));
          return response.data;
        }
        return;
      }),
    );
  }

  find(id: number) {
    return this._store.dispatch(
      createAsyncThunk(`${this._prefix}/findOne`, async (_, thunkAPI) => {
        const response = await this._service.findOne(id);

        if (response.status === HTTP_STATUS.OK) {
          thunkAPI.dispatch(this._setSelectedItem(response.data.data));
          return response.data;
        }
        return;
      }),
    );
  }

  create(data: T) {
    return this._store.dispatch(
      createAsyncThunk(`${this._prefix}/create`, async (_, thunkAPI) => {
        const response = await this._service.create(data);

        if (response.status === HTTP_STATUS.CREATED) {
          thunkAPI.dispatch(this.getList());
          return response.data;
        }
        return;
      }),
    );
  }

  update(id: number, data: T) {
    return this._store.dispatch(
      createAsyncThunk(`${this._prefix}/update`, async (_, thunkAPI) => {
        const response = await this._service.update(id, data);

        if (response.status === HTTP_STATUS.CREATED) {
          thunkAPI.dispatch(this.getList());
          return response.data;
        }
        return;
      }),
    );
  }

  updateStatus(id: number, data: Active) {
    return this._store.dispatch(
      createAsyncThunk(`${this._prefix}/updateStatus`, async (_, thunkAPI) => {
        const response = await this._service.updateStatus(id, data);

        if (response.status === HTTP_STATUS.CREATED) {
          thunkAPI.dispatch(this.getList());
          return response.data;
        }
        return;
      }),
    );
  }

  delete(id: number) {
    return this._store.dispatch(
      createAsyncThunk(`${this._prefix}/delete`, async (_, thunkAPI) => {
        const response = await this._service.delete(id);

        if (response.status === HTTP_STATUS.OK || HTTP_STATUS.NO_CONTENT) {
          thunkAPI.dispatch(this.getList());
          return response.data;
        }
        return;
      }),
    );
  }
}

export default BaseAction;
