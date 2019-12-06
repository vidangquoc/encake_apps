import {createContext} from 'react';
import {observable, action} from 'mobx';
import {eventManager} from '../services/event-manager';

class AppRootController{
  
  @observable isToastOpen = false;
  @observable toastMessage = '';
  @observable toastDuration = 0;
  @observable toastColor = 'primary';

  @action openToast = ({message = '', duration = 3000, color = 'primary'}) => {
    this.toastMessage = message;
    this.isToastOpen = true;
    this.toastDuration = duration;
    this.toastColor = color;
  }

  @action closeToast = () => {
    this.isToastOpen = false;
    this.toastMessage = '';
  }

  @action handleAjaxError = ({error, duration}) => {
    
    duration = (duration === 0 ? 0 : (parseInt(duration) || 5000));
    let message = '';
    
    if(error.isNetworkError()){
      message = 'Lỗi kết nối mạng';
    }else if(error.isTimeout()){
      message = 'Không nối được với máy chủ';
    }else if(error.isUnauthorized()){
      message = error.data.message;
    }else{
      message = 'Lỗi máy chủ';
    }
    this.openToast({message, duration, color: 'error'});
  }

  logError = ({error, info}) => {
    console.log(error);
    console.log(info);
  }

}

export const appRootController = createContext(new AppRootController());  