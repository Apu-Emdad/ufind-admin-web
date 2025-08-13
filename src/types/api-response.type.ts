/* eslint-disable check-file/filename-naming-convention */

export interface APIResponse {
  status: boolean;
  statusCode: number;
  message: string;
  translateCode: string;
  data: unknown;
}
