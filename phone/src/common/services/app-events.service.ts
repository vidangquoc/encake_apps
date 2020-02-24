import {eventManager} from './event-manager';

class AppEvents{

  openToast(params: {message: string; duration?: number; color?: string}){
    eventManager.emitGlobal('OPEN_TOAST', params);
  }  

  handleError(params: {error: any; toastDuration?: number; showErrorBox?: boolean}){
    eventManager.emitGlobal('HANDLE_ERROR', params);
  }

  logError(params: {error: any; info?: any}){
    eventManager.emitGlobal('LOG_ERROR', params);
  }

  reload(){
    eventManager.emitGlobal('RELOAD');
  }

  goTo(params: {path: string; state: any}){
    eventManager.emitGlobal('GO_TO', params);
  }
  
}

export const appEventsService = new AppEvents();