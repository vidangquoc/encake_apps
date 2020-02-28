import {serverLoggerService as serverLogger} from './http/server-logger.service';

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
    
      serverLogger.log(message, 'Invalid-Point');
    }
  }

  isEmpty(input: any){
    if (Array.isArray(input)) {
      return input.length === 0;
    }
  
    return !input || Object.keys(input).length === 0;
  }

  isString (value: any) {
    return typeof value === 'string' || value instanceof String;
  }

  extractFileNameFromUrl (url: string): string{
    let fileName = url.substring(url.lastIndexOf('/') + 1, url.length);
    
    if(fileName.lastIndexOf('?') !== -1){
      fileName = fileName.substring(0, fileName.lastIndexOf('?'))
    }
    return fileName;
  }

  isArray(obj: any){
    return obj.constructor === Array
  }

  uuidv4(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
      const r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  }
}

export const utilService = new UtilService();