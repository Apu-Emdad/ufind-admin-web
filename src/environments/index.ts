import { environment as devEnvironment } from 'src/environments/environment.dev';
import { environment as prodEnvironment } from 'src/environments/environment.prod';
import { environment as stagingEnvironment } from 'src/environments/environment.staging';

let environment;

if (process.env.ENV === 'development') {
  environment = devEnvironment;
} else if (process.env.ENV === 'production') {
  environment = prodEnvironment;
} else if (process.env.ENV === 'staging') {
  environment = stagingEnvironment;
} else {
  environment = devEnvironment;
}

export const EnvConf = environment;
