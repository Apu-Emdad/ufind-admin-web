import { Navigate } from 'react-router-dom';

import CMS from 'src/features/admin/cms';
import { PageListComponent, PageRoute, PageUpdateComponent } from 'src/features/admin/cms/page';
import { CategoryListComponent, CategoryRoute, CategoryUpdateComponent } from 'src/features/admin/cms/category';
import { ProvinceListComponent, ProvinceRoute, ProvinceUpdateComponent } from 'src/features/admin/setting/province';
import { DistrictListComponent, DistrictRoute, DistrictUpdateComponent } from 'src/features/admin/setting/district';
import {
  PageComponentListComponent,
  PageComponentRoute,
  PageComponentUpdateComponent,
} from 'src/features/admin/cms/page-component';

import { MenuListComponent, MenuRoute, MenuUpdateComponent } from 'src/features/admin/user-management/menus';
import UserManagement from 'src/features/admin/user-management';
import Role from 'src/features/admin/user-management/roles';
import EditRolePermission from 'src/features/admin/user-management/roles/edit-role-permission';
import Permission from 'src/features/admin/user-management/permission-types';
import UserRoute from 'src/features/admin/user-management/admins/user-route';
import { UserListComponent, UserUpdateComponent } from 'src/features/admin/user-management/admins';
import SETTING from 'src/features/admin/setting';
import {
  DsDivisionListComponent,
  DsDivisionRoute,
  DsDivisionUpdateComponent,
} from 'src/features/admin/setting/ds-division';
import { GramaListComponent, GramaRoute, GramaUpdateComponent } from 'src/features/admin/setting/grama';

import Dashboard from 'src/features/admin/dashboard';

import { HHApproval } from 'src/features/admin/hh-approval';
// import { HHApprovalDetails } from 'src/features/admin/hh-approval/components/hh-approval-details';
import { HHApprovalList } from 'src/features/admin/hh-approval/components/hh-approval-list';

import DataCollector from 'src/features/admin/data-collector';
import AddDataCollector from 'src/features/admin/data-collector/add-data-collector';

import I18nLocale from 'src/features/admin/setting/i18n-local';
import I18nLocaleRoute from 'src/features/admin/setting/i18n-local/i18n-locale-route';
import I18nLocaleCreate from 'src/features/admin/setting/i18n-local/components/i18n-locale-create';
import I18nLocaleUpdate from 'src/features/admin/setting/i18n-local/components/i18n-locale-update';
import I18nLocaleOptionRoute from 'src/features/admin/setting/i18n-locale-option/i18n-locale-option-route';
import I18nLocaleOption from 'src/features/admin/setting/i18n-locale-option';
import I18nLocaleOptionCreate from 'src/features/admin/setting/i18n-locale-option/components/i18n-locale-option-create';
import I18nLocaleOptionUpdate from 'src/features/admin/setting/i18n-locale-option/components/i18n-locale-option-update';

import MerchantUserRoute from 'src/features/admin/user-management/merchant-user/merchant-user-route';
import MerchantUser from 'src/features/admin/user-management/merchant-user';
import MerchantUserCreate from 'src/features/admin/user-management/merchant-user/components/merchant-user-create';
import MerchantUserUpdate from 'src/features/admin/user-management/merchant-user/components/merchant-user-update';
import DataCollectorRoute from 'src/features/admin/data-collector/data-collector-route';
import UserManage from 'src/features/admin/user-manage';
import UserManageRoute from 'src/features/admin/user-manage/user-manage-route';
import UserManageAdd from 'src/features/admin/user-manage/components/add-user';

import Reports from 'src/features/admin/reports/list';
import { HHApprovalMemberDetails } from 'src/features/admin/hh-approval/components/hh-approval-member-details';

import Reports2Route from 'src/features/admin/reports-2/reports-2-route';
import { HHInfoListComponent, HHInfoDetailsComponent } from 'src/features/admin/reports-2';

const userManagementRoutes = {
  path: 'user-management',
  element: <UserManagement />,
  children: [
    { path: 'roles', element: <Role /> },
    { path: 'roles/edit/:id', element: <Role /> },
    { path: 'roles/edit-permission/:id', element: <EditRolePermission /> },
    { path: 'permission-types', element: <Permission /> },
    { path: 'permission-types/edit/:id', element: <Permission /> },
    {
      path: 'admins',
      element: <UserRoute />,
      children: [
        { path: '', element: <UserListComponent /> },
        { path: 'create', element: <UserUpdateComponent /> },
        { path: 'edit/:id', element: <UserUpdateComponent /> },
        { path: '*', element: <h1>User Management</h1> },
      ],
    },
    {
      path: 'menus',
      element: <MenuRoute />,
      children: [
        { path: '', element: <MenuListComponent /> },
        { path: 'create', element: <MenuUpdateComponent /> },
        { path: 'edit/:id', element: <MenuUpdateComponent /> },
      ],
    },
    {
      path: 'merchant-user',
      element: <MerchantUserRoute />,
      children: [
        { path: '', element: <MerchantUser /> },
        { path: 'create', element: <MerchantUserCreate /> },
        { path: 'edit/:id', element: <MerchantUserUpdate /> },
      ],
    },
    {
      path: 'data-collector',
      element: <DataCollectorRoute />,
      children: [
        {
          path: '',
          element: <DataCollector />,
        },
        {
          path: 'create',
          element: <AddDataCollector />,
        },
      ],
    },
    { path: '*', element: <Role /> },
  ],
};

const cmsRoutes = {
  path: 'cms',
  element: <CMS />,
  children: [
    {
      path: 'page-component',
      element: <PageComponentRoute />,
      children: [
        { path: '', element: <PageComponentListComponent /> },
        { path: 'create', element: <PageComponentUpdateComponent /> },
        { path: 'edit/:id', element: <PageComponentUpdateComponent /> },
      ],
    },
    {
      path: 'page-category',
      element: <CategoryRoute />,
      children: [
        { path: '', element: <CategoryListComponent /> },
        { path: 'create', element: <CategoryUpdateComponent /> },
        { path: 'edit/:id', element: <CategoryUpdateComponent /> },
      ],
    },
    {
      path: 'page',
      element: <PageRoute />,
      children: [
        { path: '', element: <PageListComponent /> },
        { path: 'create', element: <PageUpdateComponent /> },
        { path: 'edit/:id', element: <PageUpdateComponent /> },
      ],
    },
    {
      path: 'page-menus',
      element: <h2>Page menu comming soon.</h2>,
    },
  ],
};

const settingRoutes = {
  path: 'settings',
  element: <SETTING />,
  children: [
    {
      path: 'geo-province',
      element: <ProvinceRoute />,
      children: [
        { path: '', element: <ProvinceListComponent /> },
        { path: 'create', element: <ProvinceUpdateComponent /> },
        { path: 'edit/:id', element: <ProvinceUpdateComponent /> },
      ],
    },
    {
      path: 'geo-district',
      element: <DistrictRoute />,
      children: [
        { path: '', element: <DistrictListComponent /> },
        { path: 'create', element: <DistrictUpdateComponent /> },
        { path: 'edit/:id', element: <DistrictUpdateComponent /> },
      ],
    },
    {
      path: 'geo-ds-division',
      element: <DsDivisionRoute />,
      children: [
        { path: '', element: <DsDivisionListComponent /> },
        { path: 'create', element: <DsDivisionUpdateComponent /> },
        { path: 'edit/:id', element: <DsDivisionUpdateComponent /> },
      ],
    },
    {
      path: 'geo-grama',
      element: <GramaRoute />,
      children: [
        { path: '', element: <GramaListComponent /> },
        { path: 'create', element: <GramaUpdateComponent /> },
        { path: 'edit/:id', element: <GramaUpdateComponent /> },
      ],
    },
    {
      path: 'i18n-locale',
      element: <I18nLocaleRoute />,
      children: [
        { path: '', element: <I18nLocale /> },
        { path: 'create', element: <I18nLocaleCreate /> },
        { path: 'edit/:id', element: <I18nLocaleUpdate /> },
      ],
    },
    {
      path: 'i18n-locale-option',
      element: <I18nLocaleOptionRoute />,
      children: [
        { path: '', element: <I18nLocaleOption /> },
        { path: 'create', element: <I18nLocaleOptionCreate /> },
        { path: 'edit/:id', element: <I18nLocaleOptionUpdate /> },
      ],
    },
    {
      path: 'page-menus',
      element: <h2>Page menu comming soon.</h2>,
    },
    {
      path: 'reports',
      element: <Reports />,
    },
    {
      path: 'reports-2',
      element: <Reports2Route />,
      children: [
        { path: '', element: <HHInfoListComponent /> },
        { path: 'details', element: <HHInfoDetailsComponent /> },
      ],
    },
  ],
};

const adminStaticRoutes = [
  { path: '', element: <Dashboard /> },
  {
    path: 'menu',
    element: <MenuRoute />,
    children: [
      { path: '', element: <MenuListComponent /> },
      { path: 'create', element: <MenuUpdateComponent /> },
      { path: 'edit/:id', element: <MenuUpdateComponent /> },
    ],
  },
  { path: 'roles', element: <Role /> },
  { path: 'roles/permission/:id', element: <EditRolePermission /> },
  // {
  //   path: 'users',
  //   element: <UserRoute />,
  //   children: [
  //     { path: '', element: <UserListComponent /> },
  //     { path: 'create', element: <UserUpdateComponent /> },
  //     { path: 'edit/:id', element: <UserUpdateComponent /> },
  //     { path: '*', element: <h1>User Management</h1> },
  //   ],
  // },
  { path: 'permissions', element: <Permission /> },

  {
    path: 'page-component',
    element: <PageComponentRoute />,
    children: [
      { path: '', element: <PageComponentListComponent /> },
      { path: 'create', element: <PageComponentUpdateComponent /> },
      { path: 'edit/:id', element: <PageComponentUpdateComponent /> },
    ],
  },
  {
    path: 'category',
    element: <CategoryRoute />,
    children: [
      { path: '', element: <CategoryListComponent /> },
      { path: 'create', element: <CategoryUpdateComponent /> },
      { path: 'edit/:id', element: <CategoryUpdateComponent /> },
    ],
  },
  {
    path: 'page',
    element: <PageRoute />,
    children: [
      { path: '', element: <PageListComponent /> },
      { path: 'create', element: <PageUpdateComponent /> },
      { path: 'edit/:id', element: <PageUpdateComponent /> },
    ],
  },

  { path: '*', element: <Navigate to="/admin" /> },
];

const hhApprovalRoutes = [
  {
    path: 'hh-approval',
    children: [
      {
        path: '',
        element: <HHApproval />,
      },
      {
        path: ':merchant_user',
        element: <HHApprovalList />,
      },
      // {
      //   path: 'edit/:hh_number/:merchant_user',
      //   element: <HHApprovalDetails />,
      // },
      {
        path: 'edit/:hh_number/:merchant_user',
        element: <HHApprovalMemberDetails />,
      },
    ],
  },
];

const dataCollectorRoutes = [
  {
    path: 'data-collector',
    children: [
      {
        path: '',
        element: <DataCollector />,
      },
      {
        path: 'add',
        element: <AddDataCollector />,
      },
    ],
  },
];

const userManageRoutes = [
  {
    path: 'user-manage',
    element: <UserManageRoute />,
    children: [
      {
        path: '',
        element: <UserManage />,
      },
      {
        path: 'add',
        element: <UserManageAdd />,
      },
    ],
  },
];

export {
  userManagementRoutes,
  cmsRoutes,
  adminStaticRoutes,
  settingRoutes,
  hhApprovalRoutes,
  dataCollectorRoutes,
  userManageRoutes,
};
