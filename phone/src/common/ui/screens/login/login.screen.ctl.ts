import {decorate, observable, action} from 'mobx';
import {createContext} from 'react';
import {authService} from '../../../services/http/auth.service';
import {eventManager} from '../../../services/event-manager';

class LoginScreenController{
  
  isLogging = false 
  errorMessage = '' 
  initialEmail = ''

  handleSubmit = async (credentials: {email: string; password: string}) => {
    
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

  handleRegisterButtonClick = () => {
    eventManager.emitGlobal('GO_TO', {path: '/register'} )
  }

  handleForgotPasswordButtonClick = ({email}) => {
    eventManager.emitGlobal('GO_TO', {path: '/recover-password', state: {initialEmail: email}} )
  }
}

decorate(LoginScreenController, {
  isLogging: observable, 
  errorMessage: observable,
  initialEmail: observable,
  handleSubmit: action,
  handleRegisterButtonClick: action,
  handleForgotPasswordButtonClick: action,
})

export const loginScreenController = createContext(new LoginScreenController());  