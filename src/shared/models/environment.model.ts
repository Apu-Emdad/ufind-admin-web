/* eslint-disable check-file/filename-naming-convention */

export interface IEnvironment {
  production: boolean;
  config: {
    HostUrl: string;
    ApiPath: string;
  };
}
