import {observable, action} from 'mobx';
import {createContext} from 'react';
import {userHttpService} from '../services/http/user.service';
import {eventManager} from '../services/event-manager';

class RegisterScreenController{
  @observable isRegisteredSuccessfully = false;
  @observable isRegistering = false;
  @observable registeredEmail = '';
  @observable errorMessages = {};
  //onLoginButtonClick: (data: any) => void;

  @action handleSubmit = (formData: {firstName: string; lastName: string; email: string}) => {
    
    this.isRegistering = true;
    this.errorMessages = {};

    userHttpService.createUser(formData).then( ()=> {
      this.isRegistering = false;
      this.isRegisteredSuccessfully = true; 
      this.registeredEmail = formData.email;
    }).catch( error => {
      if (error.status === 422) {
        this.isRegistering = false;
        this.errorMessages = error.errorMessages;
      }else{
        this.isRegistering = false;
        this.errorMessages = {};
        console.log(error);
        eventManager.emitGlobal('HANDLE_AJAX_ERROR',{error});
      }
    });
  }

  @action handleLoginButtonClick = ({registeredEmail}) => {
    console.log(registeredEmail);
  }

}

export const registerScreenController = createContext(new RegisterScreenController());  