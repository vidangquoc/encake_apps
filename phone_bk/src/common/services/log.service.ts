import {localStorage} from './local-storage';
import {Constants} from '../config/constants';

class LogService{
  logCount = 0;
  
  log(...args: any[]){
    if(Constants.environment !== "production"){
      for(let i=0; i<args.length; i++){
        console.log(args[i]);
      }
    }
  }

  logToStorage(message: string){
    if(Constants.environment !== "production"){
      localStorage.set(this.logCount.toString(), message);
      this.logCount ++;
    }
  }

}

export const logService = new LogService();