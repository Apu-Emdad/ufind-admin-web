import AdminAPI from 'src/apis/admin-api';
import { User, UserRefreshToken } from 'src/shared/models/auth.model';
import { APIResponse } from 'src/types/api-response.type';

class AuthService {
  login(userData: User) {
    return AdminAPI.post<APIResponse>('login/', userData);
  }

  refreshToken(refreshTokenData: UserRefreshToken) {
    return AdminAPI.post<APIResponse>('refresh-token/', refreshTokenData);
  }
}

const AdminAuthService = new AuthService();

export { AdminAuthService };
