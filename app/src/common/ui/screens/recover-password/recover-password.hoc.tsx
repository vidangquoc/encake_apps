import React, {useContext, useState, useEffect} from 'react';
import {observer} from 'mobx-react-lite';
import {useLocation} from 'react-router';
import {recoverPasswordScreenController} from '../../../controllers/recover-password.screen.ctl';
import {RecoverPasswordScreen} from './recover-password.screen';

const RecoverPasswordScreenHoc: React.FC = observer(({}) => {
  const ctl = useContext(recoverPasswordScreenController);
  
  const location = useLocation();
  const initialEmail = location.state ? location.state.initialEmail : '';
  
  return (
    <RecoverPasswordScreen
      isRecovering = {ctl.isRecovering}
      isPasswordSent = {ctl.isPasswordSent}
      initialEmail = {initialEmail}
      recoveredEmail = {ctl.recoveredEmail}
      errorMessage = {ctl.errorMessage}
      onSubmit = {ctl.handleSubmit}
      onLoginButtonClick = {ctl.handleLoginButtonClick}
    />
  );
})

export {RecoverPasswordScreenHoc}