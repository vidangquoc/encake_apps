import Constants from '../../config/constants';
import queryStringParser from 'query-string';

class UrlService {
  
  apiUrl(path){
    return Constants.apiEndpoint + this.removeSlashesAtBegining(path);
  }

  assetUrl(path){
    return Constants.assetHost + this.removeSlashesAtBegining(path);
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

const urlService = new UrlService();
export default urlService;