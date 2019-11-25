import {Sound} from './sound';

class Example{
  constructor(properties){
    this.id = properties.id;
    this.pointId = properties.pointId;
    this.content = properties.content;
    this.meaning = properties.meaning;
    this.sound = properties.sound;
  }
}

Example.fromApiJson = (json)=> {

  if( json == null){ return null; }

  return new Example({
    id: json.id,
    pointId: json.point_id,
    content: json.content,
    meaning: json.meaning,
    sound: Sound.fromApiJson(json.sound),
  });
}

export {Example}