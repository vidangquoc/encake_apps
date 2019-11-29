import React, {useContext} from 'react';
import {observer} from 'mobx-react-lite';
import {registerScreenController} from '../../../controllers/register-screen.ctl';
import {RegisterScreen} from './register-screen';

const RegisterScreenHoc: React.FC = observer(({}) => {
  const ctl = useContext(registerScreenController);

  return (
    <RegisterScreen
      isRegisteredSuccessfully = {ctl.isRegisteredSuccessfully}
      isRegistering = {ctl.isRegistering}
      registeredEmail = {ctl.registeredEmail}
      errorMessages = {ctl.errorMessages}
      onSubmit = {ctl.handleSubmit}
      onLoginButtonClick = {ctl.handleLoginButtonClick}
    />
  );
})

export {RegisterScreenHoc}