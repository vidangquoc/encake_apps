//import ClientJS from 'clientjs';
import {apiService} from './http/api.service';
import {dateService} from './date.service';

class UtilService {
  lastContent: string;
  
  detectInvalidPoint(point) {
      
    let message = "";

    if (!point) {
      message += "Current point is undefined or null";
    } else {
    
      if ( !point.reviewedSkill ) {
        message += ' no reviewed skill';
      }
    
      if (point.isValid) {
    
        if (!point.sound) {
          message += " no sound.";
        }
      
        if ( !point.mainExample ) {
          message += " no main example.";
        } else if ( !point.mainExample.sound ) {
          message += " main example has no sound";
        }
      
        if ( !point.question ) {
          message += " no question.";
        } else {
          if( point.question.questionType === 'choosing'){
            if (point.question.answers.length <= 1) {
              message += " question has less than two answers.";        
            }
            if ( !point.question.rightAnswerId ) {
              message += " question has no specified answer";
            }
          } else {
            if ( !point.question.answer ){
              message += " question has no answer";
            }
          }
        }
      }
    }

    if (message !== "") {
    
      message = `Invalid point ${JSON.stringify(point)}.${message}`;
    
      this.logToServer(message);

    }
  }

  logToServer(content) {

    const deviceInfo = this._deviceInfo();

    if (content !== this.lastContent) {
    
      this.lastContent = content;
    
      apiService.post("app_logs", {content, type: 'Javascript', device: deviceInfo} );
    }

    if(console){
      console.log( "Logged to server: " + content );
    }
  }

  logAction(action_name, data){
    
    const action: any = {};
    action.action = action_name;
    action.action_data = JSON.stringify(data);
    action.action_time =  dateService.currentTimestamp();
    action.view = window.location.pathname;
    action.device = this._deviceInfo();
    
    apiService.post("user_ui_actions", {user_ui_action: action})
  }

  isEmpty(input){
    if (Array.isArray(input)) {
      return input.length === 0;
    }
  
    return !input || Object.keys(input).length === 0;
  }

  isString (value) {
    return typeof value === 'string' || value instanceof String;
  }

  _deviceInfo(){
    return {task: "Not yet implemented"}
    /*
    const clientJs = new ClientJS();
    let deviceInfo = '';
    
    deviceInfo += ` | OS: ${clientJs.getOS().name}`;
    deviceInfo += ` | OS Version: ${clientJs.getOS().version}`;
    deviceInfo += ` | Browser: ${clientJs.getBrowser().name}`;
    deviceInfo += ` | Browser Version: ${clientJs.getBrowser().version}`;
    return deviceInfo;
    */
  }
  
}

export const utilService = new UtilService();