import {Sound} from '../models/sound';
import {ISoundPlayer} from './sound-player.interface';
import {Howl} from 'howler';

class SoundPlayerService implements ISoundPlayer{
    
  playSound(sound: Sound, options = {}) {
  }
  
  registerSounds(sounds: Sound[]){
  }
}

const soundPlayerService = new SoundPlayerService();

export {soundPlayerService, SoundPlayerService};