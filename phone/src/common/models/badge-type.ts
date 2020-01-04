import {urlService} from '../services/url.service';
import {ImageURISource} from 'react-native';
class BadgeType{
  
  badgeType: string;
  name: string;
  numberOfEffortsToGet: number;
  imageUrl: string;
  imageSource: ImageURISource;

  static fromApiJson(json): BadgeType{

    if( json == null){ return null; }
    
    const badgeType = new BadgeType();
    const imageUrl = urlService.assetUrl(json.image_url);
    badgeType.badgeType = json.badge_type;
    badgeType.name = json.name;
    badgeType.numberOfEffortsToGet = json.number_of_efforts_to_get;
    badgeType.imageUrl = imageUrl;
    badgeType.imageSource = {uri: imageUrl};
    
    return badgeType;
  }
}

export{BadgeType}