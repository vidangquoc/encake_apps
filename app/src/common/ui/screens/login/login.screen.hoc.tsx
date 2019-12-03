import React, {useContext} from 'react';
import {observer} from 'mobx-react-lite';
import {loginScreenController} from '../../../controllers/login.screen.ctl';
import {LoginScreen} from './login.screen';

const LoginScreenHoc: React.FC = observer(({}) => {
  const ctl = useContext(loginScreenController);

  return (
    <LoginScreen
      isLogging={ctl.isLogging} 
      errorMessage={ctl.errorMessage} 
      initialEmail={ctl.initialEmail}
      onSubmit={ctl.handleSubmit}
      onRegisterButtonClick={ctl.handleRegisterButtonClick} 
      onForgotPasswordButtonClick={ctl.handleForgotPasswordButtonClick}
    />
  );
})

export {LoginScreenHoc}