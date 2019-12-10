import NanoEvents from 'nanoevents';
import unbindAll from 'nanoevents/unbind-all';
import {Constants} from '../config/constants';
import {logService as logger} from '../services/log.service';
import {utilService as util} from '../services/util.service';

class EventManagerError extends Error {}

class EventManager{
  globalBindings: any;
  nanoEvents: NanoEvents<any>;
  enableLogging: boolean;

  constructor(){
    this.globalBindings = {};
    this.nanoEvents = new NanoEvents();
    this.enableLogging = Constants.eventManagerLogging || false;
  }
  
  abc(){
    console.log('ABC');
  }
  
  bindGlobal(eventName, callback){
    this._log(`BIND GLOBAL: ${eventName}`);
    
    this._throwErrorIfNotStringOrBlank("eventName", eventName);
    eventName = this._stripWhiteSpaces(eventName);
    
    if(!this.globalBindings[eventName]){
      this.globalBindings[eventName] = [];
    }

    this.globalBindings[eventName].push(this.nanoEvents.on(eventName, callback))
  }

  
  emitGlobal(eventName, data = null){
    this._log(`EMIT GLOBAL: ${eventName}`);
    this._log(data);

    this._throwErrorIfNotStringOrBlank("eventName", eventName);
    eventName = this._stripWhiteSpaces(eventName);

    this.nanoEvents.emit(eventName, data);
  }

  
  unbindGlobal(eventName){
    this._log("UNBIND GLOBAL: " + eventName);

    this._throwErrorIfNotStringOrBlank("eventName", eventName);
    eventName = this._stripWhiteSpaces(eventName);

    if(!this.globalBindings[eventName]) return;

    this.globalBindings[eventName].forEach(binding => {
      binding();
    });

    delete this.globalBindings[eventName];
  }

  
  _unbindAll(){
    unbindAll(this.nanoEvents);
    this.globalBindings = {};
  }
  
  
  clearAll(){
    unbindAll(this.nanoEvents);
    this.globalBindings = {};
  }

  _stripWhiteSpaces(str){
    return str.replace(/\s+/g, "");
  }
  
  _log(message){
    if(this.enableLogging) logger.log(message);
  }

  
  _throwErrorIfNotStringOrBlank(name, value){
    this._throwErrorIfNotString(name, value);
    if(value === ""){
      throw new EventManagerError(name + " can't be blank.");
    }
  }

  _throwErrorIfNotString(name, value){
    if(!util.isString(value)){
      throw new EventManagerError(name + " must be a string.");
    }
  }
  
}

export const eventManager = new EventManager();