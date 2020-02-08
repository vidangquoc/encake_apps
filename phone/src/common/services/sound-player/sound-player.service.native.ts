import {Sound} from '../../models/sound';
import {SoundPlayerInterface} from './sound-player.interface';
import {SoundPlayerError} from './sound-player.interface';
import {SoundPlayOptions} from './sound-player.interface';
import SoundPlayer from 'react-native-sound';
import {utilService as util} from '../util.service';

class SoundPlayerService implements SoundPlayerInterface{
  
  sounds: any = {};
  
  playSound(sound: Sound, options: SoundPlayOptions) {
    this._createSound(sound,options, true);
  }
  
  createSounds(sounds: Sound[], options: SoundPlayOptions){
    for(const sound of sounds){
      this._createSound(sound, options);
    }
  }

  releaseAllSounds(){
    for(const soundId in this.sounds){
      this.sounds[soundId].release();
      delete this.sounds[soundId];
    }
  }

  _createSound(sound: Sound, options: SoundPlayOptions, play = false): SoundPlayer {

    const handleError = (message: string, data: any) => {
      const soundPlayerError = new SoundPlayerError(message);
      soundPlayerError.data = data;
      throw soundPlayerError;
    }

    const handleOnLoad = (hasError: boolean, play: boolean) => {
      if(hasError){
        handleError("Can't load sound #" + sound.id, {sound: sound});
        return;
      }

      if(play){
        this.sounds[sound.id].play((success: boolean) => {
          if (!success) handleError("Can't play sound #" + sound.id, {sound: sound});
        })
      }
    }
    
    if(!this.sounds[sound.id]){

      if( util.isString(sound.url) && sound.url.match(/^https?:\/\//) ){ //sound from a url
        this.sounds[sound.id] = new SoundPlayer(sound.url, null, (hasError) => {
          handleOnLoad(hasError, play);
        });
      }else{ //sound from an absolute path
        this.sounds[sound.id] = new SoundPlayer(sound.url, (hasError) => {
          handleOnLoad(hasError, play);
        });
      }

    }else{

      if(play) this.sounds[sound.id].play((success: boolean) => {
        if (!success) handleError("Can't play sound #" + sound.id, {sound: sound});
      });

    }
    
    return this.sounds[sound.id];
  }
}

const soundPlayerService = new SoundPlayerService();

export {soundPlayerService, SoundPlayerService};