import {Constants} from '../config/constants';
import {ImageURISource} from 'react-native';

class PointImage{
  smallUrl: string;
  mediumUrl: string;
  bigUrl: string;
  smallSource: ImageURISource;
  mediumSource: ImageURISource;
  bigSource: ImageURISource;

  static fromApiJson(json): PointImage{
    if( json == null){ return null; }

    const pi = new PointImage();
    pi.smallUrl = Constants.assetHost + json.small_url;
    pi.mediumUrl = Constants.assetHost + json.medium_url;
    pi.bigUrl = Constants.assetHost + json.big_url;
    pi.smallSource = {uri: pi.smallUrl};
    pi.mediumSource = {uri: pi.mediumUrl};
    pi.bigSource = {uri: pi.bigUrl};
 
    return pi; 
  }
}

export {PointImage}