import {Constants} from '../config/constants';

export default class Sound{
  id: number;
  url: string;
  
  static fromApiJson = (json) => {

    if( json == null){ return null; }

    const sound = new Sound();
    sound.id = json.id;
    sound.url = (json.url === null ? null : (Constants.apiEndpoint + json.url.replace(/^\/+/, '')));

    return sound;
  }
}

export {Sound}