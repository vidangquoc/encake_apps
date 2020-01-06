import {Sound} from '../models/sound';

export interface ISoundPlayer{
  playSound: (sound: Sound, options) => void;
  registerSounds: (sounds: Sound[]) => void;
}