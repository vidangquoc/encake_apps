import {environmentVariables as envVars} from '../config/env-variables';
import queryStringParser from 'query-string';

class UrlService {
  
  apiUrl(path){
    return envVars.apiEndpoint + this.removeSlashesAtBegining(path);
  }

  assetUrl(path){
    return envVars.assetHost + this.removeSlashesAtBegining(path);
  }

  removeSlashesAtBegining(path){
    path = path || '';
    return path.replace(/^(\s)*(\/)*/, '');
  }

  getUrlParam(queryString, name){
    const parsed = queryStringParser.parse(queryString);
    return parsed[name];
  }
  
}

export const urlService = new UrlService();