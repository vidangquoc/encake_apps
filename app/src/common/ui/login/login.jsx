import React, {useRef} from 'react';
import {PropTypes} from 'prop-types';
import {IonContent, IonRow, IonItem, IonLabel, IonGrid} from '@ionic/react';
import {AppForm, AppCol, AppButton, AppInput} from '../';
import {functionCaller} from '../../common';

function Login(props){

  const emailRef = useRef();
  const passwordRef = useRef();

  const call = functionCaller.setCallerName('login-ui');

  const handleSubmit = (event) => {
    event.preventDefault();
    call('submit', props.onSubmit, {
      email: emailRef.current.value,
      password: passwordRef.current.value,
    })
  }

  const handleInputChange = (event) => {
    call('input-change', props.onInputChange, {
      inputName: event.target.name,
      inputValue: event.target.value
    });
  }

  const handleRegisterButtonClick = () => {
    call('register-link-click', props.onRegisterButtonClick);
  }

  const handleForgotPasswordButtonClick = () => {
    call('forgot-password-link-click', props.onForgotPasswordButtonClick, {
      email: emailRef.current.value
    })
  }

  return (
  <IonContent id='login_page'>
    <IonGrid>
      <IonRow color="primary" className="ion-justify-content-center">
        <AppCol>
          <AppForm onSubmit={handleSubmit} noValidate>
            <IonItem>
              <IonLabel position="floating">Email</IonLabel>
              <AppInput ref={emailRef} onIonChange={handleInputChange} defaultValue={props.initialEmail} name="email" type="email"></AppInput>
            </IonItem>
            <IonItem>
              <IonLabel position="floating">Mật khẩu</IonLabel>
              <AppInput ref={passwordRef} onIonChange={handleInputChange} name="password" type="password"></AppInput>
            </IonItem>
            {props.errorMessage &&
              <IonRow className='ion-padding-start ion-padding-top'>
                <div  className="error-message" >{props.errorMessage}</div>
              </IonRow>
            }
            <IonRow className="ion-padding-top" align-items-center="center">
              <AppButton showProgress={props.isLogging} type="submit" size="large" >
                Đăng Nhập
              </AppButton> &nbsp;&nbsp;
              <AppButton onClick={handleForgotPasswordButtonClick} color="light" size='small'>
                Quên mật khẩu?
              </AppButton>
            </IonRow>
            <IonRow className="ion-padding-top">
              <AppButton onClick={handleRegisterButtonClick} color="light" size='small'>
                Đăng kí tài khoản
              </AppButton>
            </IonRow>
          </AppForm>
        </AppCol>
      </IonRow>
    </IonGrid>
  </IonContent>
  );
}

Login.propTypes = {
  isLogging: PropTypes.bool.isRequired,
  errorMessage: PropTypes.string.isRequired,
  onSubmit: PropTypes.func.isRequired,
  onInputChange: PropTypes.func.isRequired,
  onRegisterButtonClick: PropTypes.func.isRequired,
  onForgotPasswordButtonClick: PropTypes.func.isRequired,
}

export default Login;
export {Login}