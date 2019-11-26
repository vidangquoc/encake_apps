import localStorage from 'store';
import {Constants} from '../config/constants';

class LogService{

  constructor(){
    this.logCount = 0;
  }
  
  log(){
    if(Constants.environment !== "production"){
      const args = arguments;
      for(var i=0; i<args.length; i++){
        console.log(args[i]);
      }
    }
  }

  logToStorage(message){
    if(Constants.environment !== "production"){
      localStorage.set(this.logCount.toString(), message);
      this.logCount ++;
    }
  }

}

export const logService = new LogService();