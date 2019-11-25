import Constants from '../../config/constants';

export default class Sound{
  
  constructor(properties){
    this.id = properties.id;
    this.url = properties.url;
  }
}

Sound.fromApiJson = (json) => {

  if( json == null){ return null; }

  return new Sound({
    id: json.id,
    url: (json.url === null ? null : (Constants.apiEndpoint + json.url.replace(/^\/+/, ''))),
  });
}

export {Sound}