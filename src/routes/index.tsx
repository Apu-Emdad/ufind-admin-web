import { Navigate, createBrowserRouter } from 'react-router-dom';

import { PrivateRoute } from 'src/utils/private-route';

import AccessControlModel from '../layouts/acl';

import Login from 'src/login';

import {
  adminStaticRoutes,
  cmsRoutes,
  userManagementRoutes,
  settingRoutes,
  hhApprovalRoutes,
  dataCollectorRoutes,
  userManageRoutes,
} from './route-list';

import PageNotFound from 'src/components/page-not-found';

export const Router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to={'/admin'} />,
  },
  {
    path: '/admin',
    element: (
      <PrivateRoute redirectRoute="/login">
        <AccessControlModel />
      </PrivateRoute>
    ),
    children: [
      ...adminStaticRoutes,
      { ...userManagementRoutes },
      { ...cmsRoutes },
      { ...settingRoutes },
      ...hhApprovalRoutes,
      ...dataCollectorRoutes,
      ...userManageRoutes,
      {
        path: '*',
        element: <PageNotFound />,
      },
    ],
  },
  {
    path: 'login',
    element: <Login />,
  },
  {
    path: '*',
    element: <PageNotFound />,
  },
]);
