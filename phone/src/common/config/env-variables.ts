interface EnvironmentVariables{
  environment: string;
  androidSenderId: string;
  apiEndpoint: string;
  assetHost: string;
  eventManagerLogging: boolean;
}

interface Environments{
  production: EnvironmentVariables;
  development: EnvironmentVariables;
}

const environments: Environments = {
  production: {
    environment: 'production',
    androidSenderId: '613595444997',
    apiEndpoint: 'https://encake.com/api/',
    assetHost: 'https://encake.com/',
    eventManagerLogging: false,
  },
  development: {
    environment: 'development',
    androidSenderId: '613595444997',
    apiEndpoint: 'http://localhost:3000/api/',
    assetHost: 'http://localhost:3000/',
    eventManagerLogging: true,
  }
}

let environmentVariables: EnvironmentVariables = environments.development;

const environment = process.env['REACT_APP_ENV']; 
if(environment === 'production'){
  environmentVariables = environments.production;
}

export {environmentVariables};
