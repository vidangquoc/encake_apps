import {createContext} from 'react';
import {observable, action} from 'mobx';
import {Colors} from '../ui/styles/colors';

class AppRootController{
  
  @observable isToastOpen = false;
  @observable toastMessage = '';
  @observable toastDuration = 0;
  @observable toastColor = 'primary';

  @action openToast = ({message = '', duration = 3000, color = Colors.success}) => {
    this.toastMessage = message;
    this.isToastOpen = true;
    this.toastDuration = duration;
    this.toastColor = color;
  }

  @action closeToast = () => {
    this.isToastOpen = false;
    this.toastMessage = '';
  }

  @action handleAjaxError = ({error, duration = 3000}) => {
    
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

export const appRootController = createContext(new AppRootController());  