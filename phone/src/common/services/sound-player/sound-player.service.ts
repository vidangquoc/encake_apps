import {Sound} from '../../models/sound';
import {SoundPlayerInterface} from './sound-player.interface';
import {SoundPlayOptions} from './sound-player.interface';
import {SoundPlayerError} from './sound-player.interface';
import {Howl} from 'howler';

class SoundPlayerService implements SoundPlayerInterface{
  sounds: any = {};
    
  playSound(sound: Sound, options: SoundPlayOptions = {}) {
    this._createSound(sound, options).play();
  }
  
  createSounds(sounds: Sound[], options: SoundPlayOptions = {}){
    for(let i = 0; i < sounds.length; i++){
      const sound = sounds[i];
      this._createSound(sound, options);
    }
  }

  releaseAllSounds(){
    //do nothing
  }

  _createSound(sound: Sound, options: SoundPlayOptions = {}){
    const opts = {
      id: sound.id,
      src: sound.url,
      autoplay: false,
      loop: false,
      volume: 1,
      onplayerror: () => {
        const error =  new SoundPlayerError("Can't play sound #" + sound.id);
        error.data = {sound: sound};
        throw error;
      },
      onloaderror: (errorMessage) => {
        const error =  new SoundPlayerError("Can't load sound #" + sound.id);
        error.data = {sound: sound, error: errorMessage};
        throw error;
      }
    }

    return new Howl(opts);
  }
}

const soundPlayerService = new SoundPlayerService();

export {soundPlayerService, SoundPlayerService};