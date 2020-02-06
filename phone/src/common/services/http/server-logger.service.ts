import {apiService} from './api.service';
import {logService as logger} from '../log.service';
import {environmentVariables as envVars} from '../../config/env-variables';

class ServerLoggerService{

  lastContent = '';

  log(content: string){
    //device_info = "URL: " + $location.url()
    //device_info += " | Device: " + deviceDetector.device
    //device_info += " | OS: " + deviceDetector.os
    //device_info += " | OS Version: " + deviceDetector.os_version
    //device_info += " | Browser: " + deviceDetector.browser
    //device_info += " | Browser Version: " + deviceDetector.browser_version
    const deviceInfo = {};
    
    if(content != this.lastContent){
      this.lastContent = content;
      apiService.post("app_logs", {content: content, type: 'Javascript', device: JSON.stringify(deviceInfo)});
    }

    if(envVars.environment !== 'production'){
      logger.log(content)
    }
  }
}

export const serverLoggerService = new ServerLoggerService();