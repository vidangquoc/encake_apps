import {urlService} from '../services';

class BadgeType{
  constructor(properties){
    this.badgeType = properties.badgeType;
    this.name = properties.name;
    this.numberOfEffortsToGet = properties.numberOfEffortsToGet;
    this.imageUrl = properties.imageUrl;
  }
}

BadgeType.fromApiJson = (json) => {

  if( json == null){ return null; }
  
  return new BadgeType({
    badgeType: json.badge_type,
    name: json.name,
    numberOfEffortsToGet: json.number_of_efforts_to_get,
    imageUrl: urlService.assetUrl(json.image_url),
  });

}

export{BadgeType}