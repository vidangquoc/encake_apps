import React, {useRef} from 'react';
import {PropTypes} from 'prop-types';
import {IonContent, IonGrid, IonRow, IonItem, IonLabel} from '@ionic/react';
import {AppForm, AppButton, AppInput, AppCol} from '../';
import {functionCaller} from '../../common';

function RecoverPassword(props){
  const emailRef = useRef();
  const call = functionCaller.setCallerName('recover-password-ui');

  function handleSubmit(event){
    event.preventDefault();
    call('submit', props.onSubmit, {email: emailRef.current.value});
  }

  function handleInputChange(event){
    call('input-change', props.onInputChange, {
      inputName: event.target.name,
    });
  }

  function handleLoginButtonClick(){
    call('login-button-click', props.onLoginButtonClick, {
      recoveredEmail: props.recoveredEmail
    })
  }

  function RecoverSuccessfully(){
    return(
      <div className="ion-text-center ion-padding-top">
        <span>Mật khẩu mới đã được gửi đến email của bạn.</span> <br/><br/>
        <AppButton onClick={handleLoginButtonClick} type="button" size="large">Đăng Nhập</AppButton>  
      </div>
    );
  }

  function RecoverPasswordForm(){
    return (
      <AppForm onSubmit={handleSubmit} noValidate>
        <IonItem>
          <IonLabel position="floating">Email</IonLabel>
          <AppInput ref={emailRef} onIonChange={handleInputChange} defaultValue={props.initialEmail} name="email" type="email"></AppInput>
        </IonItem>
        {props.errorMessage &&
          <IonRow className='ion-padding-start ion-padding-top'>
            <div  className="error-message" >{props.errorMessage}</div>
          </IonRow>
        }
        <IonRow className="ion-padding-top" align-items-center="center">
          <AppButton showProgress={props.isRecovering} type="submit" size="large" >
            Gửi mật khẩu
          </AppButton>
        </IonRow>
      </AppForm>
    );
  }

  return (
  <IonContent id="recover-password-page">
    <IonGrid>
      <IonRow color="primary" className="ion-justify-content-center">
        <AppCol>
          {props.isPasswordSent ? (
            RecoverSuccessfully()
          ) : (
            RecoverPasswordForm()
          )}
        </AppCol>
      </IonRow>
    </IonGrid>
  </IonContent>
  );  
}

RecoverPassword.propTypes = {
  initialEmail: PropTypes.string.isRequired,
  recoveredEmail: PropTypes.string.isRequired,
  errorMessage: PropTypes.string.isRequired,
  isRecovering: PropTypes.bool.isRequired,
  isPasswordSent: PropTypes.bool.isRequired,
  onSubmit: PropTypes.func.isRequired,
  onInputChange: PropTypes.func.isRequired,
  onLoginButtonClick: PropTypes.func.isRequired,
}

export default RecoverPassword;
export {RecoverPassword}