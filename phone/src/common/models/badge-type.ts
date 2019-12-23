import {urlService} from '../services/url.service';

class BadgeType{
  
  badgeType: string;
  name: string;
  numberOfEffortsToGet: number;
  imageUrl: string;

  static fromApiJson(json): BadgeType{

    if( json == null){ return null; }
    
    const badgeType = new BadgeType();
    badgeType.badgeType = json.badge_type;
    badgeType.name = json.name;
    badgeType.numberOfEffortsToGet = json.number_of_efforts_to_get;
    badgeType.imageUrl = urlService.assetUrl(json.image_url)
    
    return badgeType;
  }
}

export{BadgeType}