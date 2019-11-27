import {Howl} from 'howler';

class SoundPlayerService{
  sounds: any = {};
    
  playSound(sound, options = {}) {
    this._createSound(sound, options).play();
  }
  
  registerSounds(sounds){
    for(let i = 0; i < sounds.length; i++){
      const sound = sounds[i];
      this._createSound(sound);
    }
  }

  _createSound(sound, options = {}){
    const opts = { ...{
      src: sound.url,
      autoplay: false,
      loop: false,
      volume: 1,
      onend: () => {}
    }, options}

    return new Howl(opts);
  }
}

const soundPlayerService = new SoundPlayerService();

export {soundPlayerService, SoundPlayerService};