const urlPrefix = {
  userManagement: 'user-management',
  cms: 'cms',
  settings: 'settings',
  reports: 'reports',
};

export const ResourceURLList = {
  userManagement: {
    menu: `${urlPrefix.userManagement}/menus`,
    roles: `${urlPrefix.userManagement}/roles`,
    admins: `${urlPrefix.userManagement}/admins`,
    permission_types: `${urlPrefix.userManagement}/permission-types`,
    merchant_user: `${urlPrefix.userManagement}/merchant-user`,
    user_apply: `${urlPrefix.userManagement}/user-applay/`,
  },
  cms: {
    page_component: `${urlPrefix.cms}/page-component`,
    category: `${urlPrefix.cms}/page-category`,
    page: `${urlPrefix.cms}/page`,
    page_menus: `${urlPrefix.cms}/page-menus`,
  },
  settings: {
    i18n_locale: `${urlPrefix.settings}/i18n-locale`,
    locale_option: `${urlPrefix.settings}/i18n-locale-option`,
    province: `${urlPrefix.settings}/geo-province`,
    district: `${urlPrefix.settings}/geo-district`,
    ds_division: `${urlPrefix.settings}/geo-ds-division`,
    grama: `${urlPrefix.settings}/geo-grama`,
  },
  reports: {
    list: `${urlPrefix.reports}/beneficiary`,
  },
};
