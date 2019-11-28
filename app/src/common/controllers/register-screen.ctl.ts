import {observable, action} from 'mobx';
import {createContext} from 'react';

class RegisterScreenController{
  @observable isRegisteredSuccessfully: boolean;
  @observable isRegistering: boolean;
  @observable registeredEmail: string;
  @observable errorMessages: any;
  //onLoginButtonClick: (data: any) => void;
  @action handleSubmit = (formData: {firstName: string; lastName: string; email: string}) => {
    console.log(formData)
  }

  @action handleLoginButtonClick = ({registeredEmail}) => {
    console.log(registeredEmail);
  }

}

export const registerScreenController = createContext(new RegisterScreenController());  