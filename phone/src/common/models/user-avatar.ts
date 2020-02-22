import {environmentVariables as envVars} from '../config/env-variables';
import {ImageURISource} from 'react-native';

class UserAvatar{
  url: string;
  tinyUrl: string;
  thumbUrl: string;
  teaserUrl: string;
  tinySource: ImageURISource;
  thumbSource: ImageURISource;
  teaserSource: ImageURISource;

  static fromApiJson(json: any): UserAvatar{
    
    if( json === null || json.url === null){ return null; }
    
    const a = new UserAvatar();
    a.url = envVars.assetHost + json.url;
    a.tinyUrl = envVars.assetHost + json.tiny.url;
    a.thumbUrl = envVars.assetHost + json.thumb.url;
    a.teaserUrl = envVars.assetHost + json.teaser.url;
    a.tinySource = {uri: a.tinyUrl};
    a.thumbSource = {uri: a.thumbUrl};
    a.teaserSource = {uri: a.teaserUrl};
 
    return a;
  }
}

export {UserAvatar}