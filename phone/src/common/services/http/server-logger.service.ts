import {apiService} from './api.service';
import {deviceInfoService as deviceInfo} from '../device-info/device-info.service';
import {logService as logger} from '../log.service';
import {environmentVariables as envVars} from '../../config/env-variables';

class ServerLoggerService{

  lastContent = '';

  async log(content: any){
    if(content != this.lastContent){
      if(envVars.environment !== 'production'){
        logger.log(content)
      }
      this.lastContent = content;
      const device = await deviceInfo.getInfo();
      return apiService.post("app_logs", {content: JSON.stringify(content), type: 'Javascript', device: JSON.stringify(device)});
    }
  }

}

export const serverLoggerService = new ServerLoggerService();