/* eslint-disable check-file/filename-naming-convention */

interface User {
  username: string;
  password: string;
  rememberMe: boolean;
}

interface UserRefreshToken {
  refresh_token: string;
  user_id: number;
}

export type { User, UserRefreshToken };
