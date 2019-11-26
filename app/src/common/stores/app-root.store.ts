import {observable, action, decorate} from 'mobx';
import {createContext} from 'react';

class AppRootStore{
  
  isToastOpen = false;
  toastMessage = '';
  toastDuration = 0;
  toastColor;
  
  openToast = ({message, duration, color}) => {
    this.toastMessage = message;
    this.isToastOpen = true;
    this.toastDuration = duration;
    this.toastColor = color;
  }

  closeToast = () => {
    this.isToastOpen = false;
    this.toastMessage = '';
  }

  handleAjaxError = ({error, duration}) => {
    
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

decorate(AppRootStore, {
  isToastOpen: observable,
  toastMessage: observable,
  openToast: action,
  closeToast: action,
  handleAjaxError: action,
})

export const AppRootStoreContext = createContext(new AppRootStore());  