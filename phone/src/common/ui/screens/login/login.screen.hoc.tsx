import React, {useContext} from 'react';
import {useLocation} from 'react-router';
import {observer} from 'mobx-react-lite';
import {loginScreenController} from '../../../controllers/login.screen.ctl';
import {LoginScreen} from './login.screen';

const LoginScreenHoc: React.FC = observer(({}) => {
  const ctl = useContext(loginScreenController);

  const location = useLocation();
  const initialEmail = location.state ? location.state.initialEmail : '';
  
  return (
    <LoginScreen
      isLogging={ctl.isLogging} 
      errorMessage={ctl.errorMessage} 
      initialEmail={initialEmail}
      onSubmit={ctl.handleSubmit}
      onRegisterButtonClick={ctl.handleRegisterButtonClick} 
      onForgotPasswordButtonClick={ctl.handleForgotPasswordButtonClick}
    />
  );
})

export {LoginScreenHoc}