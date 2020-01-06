import {decorate, observable, action} from 'mobx';
import {createContext} from 'react';
import {userHttpService} from '../../../services/http/user.service';
import {eventManager} from '../../../services/event-manager';

class RecoverPassordScreenController{
  isRecovering = false;
  isPasswordSent = false;
  initialEmail = '';
  recoveredEmail = '';
  errorMessage = '';
  
  handleSubmit = async ({email}) => {

    this.isRecovering = true;
    this.errorMessage = '';

    try{
      await userHttpService.recoverPassword(email);
      this.isRecovering = false;
      this.isPasswordSent = true; 
      this.recoveredEmail = email;
    }catch(error){
      this.isRecovering = false
      if (error.status === 422) {
        this.errorMessage = error.message;
      }else{
        eventManager.emitGlobal('HANDLE_AJAX_ERROR',{error});
      }
    }
  }

  handleLoginButtonClick = ({recoveredEmail}) => {
    eventManager.emitGlobal('GO_TO',{path: '/login', state: {initialEmail: recoveredEmail}});
  }
}

decorate(RecoverPassordScreenController, {
  isRecovering: observable,
  isPasswordSent: observable,
  initialEmail: observable,
  recoveredEmail: observable,
  errorMessage: observable,
  handleSubmit: action,
})

export const recoverPasswordScreenController = createContext(new RecoverPassordScreenController());  