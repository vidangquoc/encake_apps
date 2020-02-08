import {Sound} from '../../models/sound';

export interface SoundPlayOptions{
  nothing?: any;
}

export class SoundPlayerError extends Error{
  message = '';
  name = 'SoundPlayerError';
  data = {};
}

export interface SoundPlayerInterface{
  playSound: (sound: Sound, options: SoundPlayOptions) => void;
  createSounds: (sounds: Sound[], options: SoundPlayOptions) => void;
  releaseAllSounds: () => void;
}