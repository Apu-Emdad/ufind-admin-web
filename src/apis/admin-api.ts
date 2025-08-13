import axios from 'axios';
import { setupInterceptorsTo } from '../config/http-interceptors';
import { EnvConf as environment } from 'src/environments/index';

const AdminAxiosInstance = axios.create({
  baseURL: environment.config.HostUrl + environment.config.ApiPath,
});

const AdminAPI = setupInterceptorsTo(AdminAxiosInstance);

export { AdminAxiosInstance };
export default AdminAPI;
