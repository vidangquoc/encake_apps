import {localStorage} from './local-storage';
import {environmentVariables as envVars} from '../config/env-variables'

class LogService{
  logCount = 0;
  
  log(...args: any[]){
    if(envVars.environment !== "production"){
      for(let i=0; i<args.length; i++){
        console.log(args[i]);
      }
    }
  }

  logToStorage(message: string){
    if(envVars.environment !== "production"){
      localStorage.set(this.logCount.toString(), message);
      this.logCount ++;
    }
  }

}

export const logService = new LogService();