import { Outlet, useLocation } from 'react-router-dom';
import React, { useContext, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from 'src/redux';
import ErrorDialog from 'src/components/error-dialog/error-dialog';
import { Header } from 'src/components/header/header';
import Loader from 'src/components/loader/loader';
import { Menu } from 'src/shared/models/menu.model';
import { useMenuTree } from 'src/hooks/use-menu-tree';
import '../app/app.scss';
import Sidebar from 'src/components/sidebar/sidebar';
import { commonMenuActions } from 'src/redux/store/common-menu/common-menu-actions';
import { setCommonMenuTree } from 'src/redux/store/common-menu/common-menu-reducer';
import { Box, styled } from '@mui/material';
import { languageActions } from 'src/redux/store/languages/language-actions';
import SnackbarMessage from 'src/components/snackbar-message/snackbar-message';

const AccessContext = React.createContext({} as any);

export const useAccess = () => useContext(AccessContext);

const AccessControlModel = () => {
  const dispatch = useDispatch<AppDispatch>();

  const loading = useSelector<RootState>((state) => state.global.loading);
  const [loader, _setLoader] = useState(loading);

  const commonMenuList = useSelector((state: RootState) => state.commonMenus.list);
  const [permission, setPermission] = useState<any>(null);
  const filteredMenuList = commonMenuList.filter((item) => !('can_view' in item && item.can_view === false));
  const createMenuTree = useMenuTree(filteredMenuList as Menu[]);
  const location = useLocation();

  useEffect(() => {
    const commonMenus = commonMenuList;
    /* 
      1) Set active clicked menu permission, only if its list and not /edit
    */
    const activeSelectedMenu = commonMenus.reduce(
      (closestMatch, item) => {
        if (
          item?.router_link?.length > closestMatch.router_link?.length &&
          location.pathname.startsWith(item?.router_link)
        ) {
          return item;
        }
        return closestMatch;
      },
      { router_link: '' },
    );

    if (activeSelectedMenu.id) {
      setPermission(activeSelectedMenu);
    }
  }, [location.pathname]);

  useEffect(() => {
    dispatch(commonMenuActions.getList());
    dispatch(languageActions.getI18nLocaleList());
  }, [dispatch]);

  useEffect(() => {
    dispatch(setCommonMenuTree(createMenuTree.tree));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [commonMenuList]);

  return (
    <AccessContext.Provider value={{ acl: permission }}>
      <AppLayout className="main-app">
        <div className="sidebar">
          <Sidebar />
        </div>
        <div className="layout-content">
          <Header />
          <div className="">
            <SnackbarMessage />
            {loader ? <Loader /> : <Outlet />}
          </div>
        </div>
        <ErrorDialog />
      </AppLayout>
    </AccessContext.Provider>
  );
};

const AppLayout = styled(Box)`
  display: flex;

  .sidebar {
    height: 100vh;
  }

  .layout-content {
    width: calc(100% - 260px);
    height: 100vh;
    overflow: auto;
  }
`;

export default AccessControlModel;
