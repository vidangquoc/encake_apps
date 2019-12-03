import React, {useContext} from 'react';
import {observer} from 'mobx-react-lite';
//import {registerScreenController} from '../../../controllers/register-screen.ctl';
import {LoginScreen} from './login.screen';

const LoginScreenHoc: React.FC = observer(({}) => {
  //const ctl = useContext(registerScreenController);

  return (
    <LoginScreen
      isLogging={false} 
      errorMessage={''} 
      initialEmail={''}
      onSubmit={() => {}}
      onRegisterButtonClick={() => {}} 
      onForgotPasswordButtonClick={() => {}}
    />
  );
})

export {LoginScreenHoc}