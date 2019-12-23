import {createContext} from 'react';
import {observable, action, decorate} from 'mobx';
import {Colors} from '../styles/colors';

class AppRootController{
  
  isToastOpen = false;
  toastMessage = '';
  toastDuration = 0;
  toastColor = 'primary';

  openToast = ({message = '', duration = 3000, color = Colors.success}) => {
    this.toastMessage = message;
    this.isToastOpen = true;
    this.toastDuration = duration;
    this.toastColor = color;
  }

  closeToast = () => {
    this.isToastOpen = false;
    this.toastMessage = '';
  }

  handleAjaxError = ({error, duration = 3000}) => {
    
    let message = '';
    if(error.constructor.name === 'AjaxErrorResponse'){
      if(error.isNetworkError()){
        message = 'Lỗi kết nối mạng';
      }else if(error.isTimeout()){
        message = 'Không nối được với máy chủ';
      }else if(error.isUnauthorized()){
        message = error.data.message;
      }else{
        message = 'Lỗi máy chủ';
      }
    }else{
      message = 'Lỗi không xác định';
      this.logError({error})
    }
    this.openToast({message, duration, color: Colors.danger});

  }

  logError = ({error, info = {}}) => {
    console.log(error);
    console.log(info);
  }

}

decorate(AppRootController, {
  isToastOpen: observable,
  toastMessage: observable,
  toastDuration: observable,
  toastColor: observable,
  openToast: action,
  closeToast: action,
  handleAjaxError: action,
})

export const appRootController = createContext(new AppRootController());  