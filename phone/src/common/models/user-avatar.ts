import {environmentVariables as envVars} from '../config/env-variables';
import {ImageURISource} from 'react-native';

class UserAvatar{
  url: string;
  thumbUrl: string;
  source: ImageURISource;
  thumbSource: ImageURISource;

  static fromApiJson(json: any): UserAvatar{
    
    if( json === null || json.url === null){ return null; }
    
    const a = new UserAvatar();
    a.url = envVars.assetHost + json.url;
    a.thumbUrl = envVars.assetHost + json.thumb.url;
    a.source = {uri: a.url};
    a.thumbSource = {uri: a.thumbUrl};
 
    return a;
  }
}

export {UserAvatar}