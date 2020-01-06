import {observable, action, decorate} from 'mobx';
import {createContext} from 'react';
import {userHttpService} from '../../../services/http/user.service';
import {eventManager} from '../../../services/event-manager';
import {User} from '../../../models/user';

class RegisterScreenController{
  isRegisteredSuccessfully = false;
  isRegistering = false;
  registeredEmail = '';
  errorMessages = {};

  handleSubmit = async (formData: {firstName: string; lastName: string; email: string}) => {
    
    this.isRegistering = true;
    this.errorMessages = {};

    try{
      await userHttpService.createUser(formData as User);
      this.isRegistering = false;
      this.isRegisteredSuccessfully = true; 
      this.registeredEmail = formData.email;
    }catch(error){
      this.isRegistering = false;
      if (error.status === 422) {
        this.errorMessages = error.errorMessages;
      }else{
        eventManager.emitGlobal('HANDLE_AJAX_ERROR',{error});
      }
    }
  }

  handleLoginButtonClick = ({registeredEmail}) => {
    eventManager.emitGlobal('GO_TO',{path: '/login', state: {initialEmail: registeredEmail}});
  }
}

decorate(RegisterScreenController, {
  isRegisteredSuccessfully: observable,
  isRegistering: observable,
  registeredEmail: observable,
  errorMessages: observable,
  handleSubmit: action,
  handleLoginButtonClick: action,
})

export const registerScreenController = createContext(new RegisterScreenController());  