import {Constants} from '../config/constants';

class PointImage{
  smallUrl: string;
  mediumUrl: string;
  bigUrl: string;

  static fromApiJson(json): PointImage{
    if( json == null){ return null; }

    const pi = new PointImage();
    pi.smallUrl = Constants.assetHost + json.small_url;
    pi.mediumUrl = Constants.assetHost + json.medium_url;
    pi.bigUrl = Constants.assetHost + json.big_url;
 
    return pi; 
  }
}

export {PointImage}