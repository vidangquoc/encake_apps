import {serverLoggerService as serverLogger} from './http/server-logger.service';
import {logService as logger} from './log.service';

class FunctionCallerService{
  callerName = '';

  constructor(){
    this._call = this._call.bind(this);
  }

  setCallerName(callerName: string){
    this.callerName = callerName;
    return this._call;
  }

  _call(eventName: string, callback: Function, data: any  = null){
    logger.log(`${this.callerName} CALLS ${eventName}`)
    logger.log(data);
    serverLogger.logUIAction(this.callerName, eventName, data);
    callback(data);
  }
}

export const functionCallerService = new FunctionCallerService();