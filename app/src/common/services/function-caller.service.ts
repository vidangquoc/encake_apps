import {logService as logger} from './log.service';

class FunctionCallerService{
  constructor(){
    this.callerName='';
    this._call = this._call.bind(this);
  }

  setCallerName(callerName){
    this.callerName = callerName;
    return this._call;
  }

  _call(eventName, callback, data){
    logger.log(`${this.callerName} CALLS ${eventName}`)
    logger.log(data);
    callback(data);
  }
}

export const functionCallerService = new FunctionCallerService();