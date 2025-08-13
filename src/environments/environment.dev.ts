/* eslint-disable check-file/filename-naming-convention */

import { IEnvironment } from 'src/shared/models/environment.model';

export const environment: IEnvironment = {
  production: false,
  config: {
    HostUrl: process.env.HOST_URL as string,
    ApiPath: process.env.HOST_URL_API_ENDPOINT as string,
  },
};
