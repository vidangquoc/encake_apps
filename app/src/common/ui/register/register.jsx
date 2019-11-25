import React from 'react';
import { PropTypes } from 'prop-types';
import {useRef} from 'react';
//import Icon from '../common/icon';
//import {arrowRoundBack} from 'ionicons/icons';
import {IonContent, IonGrid, IonRow, IonCol, IonItem, IonLabel} from '@ionic/react';
import {AppButton, AppCol, AppForm, AppInput} from '../';
import {functionCaller} from '../../common/';

function Register(props){
  
  const firstNameRef = useRef();
  const lastNameRef = useRef();
  const emailRef = useRef();

  const call = functionCaller.setCallerName('register-ui');
  
  function handleSubmit(event){
    event.preventDefault();
    call('submit', props.onSubmit, {
      firstName: firstNameRef.current.value,
      lastName: lastNameRef.current.value,
      email: emailRef.current.value,
    })
  }

  function handleInputChange(event){
    call("input-change", props.onInputChange, {
      inputName: event.target.name
    });
  }

  function handleLoginButtonClick(){
    call('login-button-click', props.onLoginButtonClick, {
      registeredEmail: props.registeredEmail
    })
  }

  function Error({message}){
    if(message){
      return (
        <div className="error-message ion-padding-start" >{message}</div>
      )
    }
    return null;
  }

  const errors = props.errorMessages || {};

  function RegisterSuccessfully()
  {
    return(
      <div className="ion-text-center ion-padding-top">
        Thông tin tài khoản đã được gửi đến email của bạn. <br/><br/>
        <AppButton onClick={handleLoginButtonClick} size="large" >Đăng Nhập</AppButton>  
      </div>
    )
  }

  function RegisterForm(){
    return(
      <AppForm onSubmit={handleSubmit} noValidate>
        <IonRow>
          <IonCol size-md="6">
            <IonItem>
              <IonLabel position="floating">Họ</IonLabel>
              <AppInput ref={lastNameRef} onIonChange={handleInputChange} name="lastName" type="text"></AppInput>
            </IonItem>
            <Error message={errors.lastName} />
          </IonCol>
          <IonCol size-md="6">
            <IonItem>
              <IonLabel position="floating">Tên</IonLabel>
              <AppInput ref={firstNameRef} onIonChange={handleInputChange} name="firstName" type="text" ></AppInput>
            </IonItem>
            <Error message={errors.firstName} />
          </IonCol>
        </IonRow>
        <IonItem>
          <IonLabel position="floating">Email</IonLabel>
          <AppInput ref={emailRef} onIonChange={handleInputChange} name="email" type="email"></AppInput>
        </IonItem>
        <Error message={errors.email} />
        <div className="ion-padding-top">
          <AppButton showProgress={props.isRegistering} size="large" type="submit" >Đăng Kí</AppButton>
        </div>
      </AppForm>
    );
  }

  return (
    <IonContent>
      <IonGrid>
        <IonRow color="primary" className="ion-justify-content-center">
          <AppCol>
            {props.isRegisteredSuccessfully ? (
              RegisterSuccessfully()
            ) : (
              RegisterForm()
            )}
          </AppCol>
        </IonRow>
      </IonGrid>
    </IonContent>
  );
}

Register.propTypes = {
  isRegisteredSuccessfully: PropTypes.bool.isRequired,
  isRegistering: PropTypes.bool.isRequired,
  registeredEmail: PropTypes.string.isRequired,
  errorMessages: PropTypes.object.isRequired,
  onSubmit: PropTypes.func.isRequired,
  onInputChange: PropTypes.func.isRequired,
  onLoginButtonClick: PropTypes.func.isRequired,
}

export {Register};