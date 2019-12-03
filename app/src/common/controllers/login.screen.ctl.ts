import {observable, action} from 'mobx';
import {createContext} from 'react';
import {authService} from '../services/http/auth.service';
import {eventManager} from '../services/event-manager';

class LoginScreenController{
  
  @observable isLogging = false 
  @observable errorMessage = '' 
  @observable initialEmail = ''
  //onSubmit={() => {}}
  //onRegisterButtonClick={() => {}} 
  //onForgotPasswordButtonClick={() => {}}

  @action handleSubmit = async (credentials: {email: string; password: string}) => {
    
    this.isLogging = true;
    this.errorMessage = '';

    try{
      await authService.logIn(credentials);
      this.isLogging = false;
      eventManager.emitGlobal('GO_TO', {path: '/'});
    }catch(error){
      this.isLogging = false;
      if (error.status === 422) {
        this.errorMessage = error.message;
      }else{
        eventManager.emitGlobal('HANDLE_AJAX_ERROR',{error});
      }
    }
  }

  @action handleRegisterButtonClick = () => {
    eventManager.emitGlobal('GO_TO', {path: '/register'} )
  }

  @action handleForgotPasswordButtonClick = ({email}) => {
    eventManager.emitGlobal('GO_TO', {path: '/recover-password', state: {initialEmail: email}} )
  }
}

export const loginScreenController = createContext(new LoginScreenController());  