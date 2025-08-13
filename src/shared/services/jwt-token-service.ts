import { AppStore, RootState } from 'src/redux';

class JwtTokenService {
  private reduxStore: RootState;

  constructor() {
    this.reduxStore = AppStore.getState();
  }

  getJwtToken() {
    return this.reduxStore.auth.token;
  }

  getJwtRefreshToken() {
    return this.reduxStore.auth.refresh_token;
  }
}

export const JWTTokenService = new JwtTokenService();
