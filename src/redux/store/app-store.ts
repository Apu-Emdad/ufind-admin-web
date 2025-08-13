import { configureStore, combineReducers } from '@reduxjs/toolkit';

//prettier-ignore
import { globalReducer, AdminAuthReducer, MenuReducer, RolesReducer, UserResourceReducer, LanguageReducer, PermissionTypeReducer, CommonMenuReducer, } from './reducer';
import { useDispatch } from 'react-redux';
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import storage from 'redux-persist/lib/storage';

const persistConfig = {
  key: 'root',
  version: 1,
  storage,
};

const AppStoreReducer = combineReducers({
  global: globalReducer,
  auth: AdminAuthReducer,
  menus: MenuReducer,
  roles: RolesReducer,
  userResource: UserResourceReducer,
  languages: LanguageReducer,
  permissionTypes: PermissionTypeReducer,
  commonMenus: CommonMenuReducer,
});

const persistedReducer = persistReducer(persistConfig, AppStoreReducer);

const rootReducer = (state: any, action: any) => {
  if (action.type === 'adminAuth/removeAuthData') {
    localStorage.clear(); // remove local storage all data
    // Reset the entire state to its initial state when removeAuthData is dispatched
    state = undefined;
  }
  return persistedReducer(state, action);
};

export const AppStore = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const persistor = persistStore(AppStore);

export type RootState = ReturnType<typeof AppStore.getState>;
export type AppDispatch = typeof AppStore.dispatch;
