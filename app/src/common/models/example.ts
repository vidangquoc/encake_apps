import {Sound} from './sound';

class Example{
  id: number;
  pointId: number;
  content: string;
  meaning: string;
  sound: Sound;

  static fromApiJson(json): Example{

    if( json == null){ return null; }
    
    const example = new Example();
    example.id = json.id;
    example.pointId = json.point_id;
    example.content = json.content;
    example.sound = Sound.fromApiJson(json.sound);
    return example;
  }
}

export {Example}