import Constants from '../../config/constants';

class PointImage{
  
  constructor(properties){
    this.smallUrl = properties.smallUrl;
    this.mediumUrl = properties.mediumUrl;
    this.bigUrl = properties.bigUrl;
  }
}

PointImage.fromApiJson = (json) => {

  if( json == null){ return null; }
  
  return new PointImage({
    smallUrl: Constants.assetHost + json.small_url,
    mediumUrl: Constants.assetHost + json.medium_url,
    bigUrl: Constants.assetHost + json.big_url,
  });
}

export {PointImage}