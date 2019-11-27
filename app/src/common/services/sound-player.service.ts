const soundManager = require('soundmanager2/script/soundmanager2.js').soundManager;

class SoundPlayer {
  isReady: boolean;
  onReadyCallbacks: Function[];
  playingSoundKey: string;
    
  constructor() {
    
    this.isReady = false;
    this.onReadyCallbacks = [];

    soundManager.setup({
    
      url: null, //this.options.swf_files_path,
      
      debugMode: false,
      
      flashVersion: 9,
      
      onready: () => { 
        if(!soundManager.supported()){ 
          throw new Error('SoundManager2: Sound is not supported');
        }else{
          for(const callback of this.onReadyCallbacks ){
            callback();
          }
          this.onReadyCallbacks = [];
        } 
      }
    });
  }
  
  playSound(sound) {

    if (this._soundRegistered(sound)) {
      
      if (this.playingSoundKey != null) { soundManager.stop(this.playingSoundKey); }       
      
      const soundM = soundManager.getSoundById(this._soundKey(sound)); 
      if( soundM ){
        soundM.play({volume: 100})
      }
      
      this.playingSoundKey = this._soundKey(sound);
      
    } else {
      return this._registerSound(sound, true);
    }
  }
  
  registerSounds(sounds){

    let index = 0;
    
    const register = ()=> {
      const sound = sounds[index];
      if( sound ){
        this._registerSound(sound, false, ()=> {
          index += 1;
          register();
        });
      }
    }

    if(this.isReady){
      register();
    }else{
      this.onReadyCallbacks.push( ()=>{
        register();
      })
    }
  }
      
  releaseAllSounds(stopPlayingSound){
    
    if (stopPlayingSound == null){ 
      stopPlayingSound = false; 
    }
    //do nothing
  }

  _registerSound(sound, play, callback = null) {
    
    if (play == null) { play = false; }
    if (this._soundRegistered(sound)) { return; }

    return soundManager.createSound({
            
      id: this._soundKey(sound),
      
      url: sound.url,
      
      autoLoad: true,
      
      autoPlay: false,
      
      onload: () => { 
        if(play){ 
          this.playSound(sound); 
        }
        if(callback){
          callback();
        }
      }
    });
  }
      
  _soundKey(sound) {
    return sound.id; 
  }
    
  _soundRegistered(sound){ return (soundManager.getSoundById(this._soundKey(sound)) != null); }
}

const soundPlayer = new SoundPlayer();

export default soundPlayer;