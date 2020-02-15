import {apiService} from './api.service';
import {deviceInfoService as deviceInfo} from '../device-info/device-info.service';
import {logService as logger} from '../log.service';
import {dateService} from '../date.service';
import {environmentVariables as envVars} from '../../config/env-variables';

class ServerLoggerService{

  lastContent = '';

  async log(content: any, type = ''){
    if(content != this.lastContent){
      if(envVars.environment !== 'production'){
        logger.log(content)
      }
      this.lastContent = content;
      const device = await deviceInfo.getInfo();
      return apiService.post("app_logs", {content: JSON.stringify(content), log_type: type, device: JSON.stringify(device)});
    }
  }

  async logUIAction(actionName: string, data: any){
    
    const device = await deviceInfo.getInfo();
    const action: any = {};
    action.action = actionName;
    action.action_data = JSON.stringify(data);
    action.action_time =  dateService.currentTimestamp();
    action.view = window.location.pathname;
    action.device = JSON.stringify(device); 
    
    apiService.post("user_ui_actions", {user_ui_action: action})
  }

}

export const serverLoggerService = new ServerLoggerService();