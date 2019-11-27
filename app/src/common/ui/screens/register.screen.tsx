import React, {useRef} from 'react';
//import Icon from '../common/icon';
//import {arrowRoundBack} from 'ionicons/icons';
//import {IonContent, IonGrid, IonRow, IonCol, IonItem, IonLabel} from '@ionic/react';
//import {AppButton, AppCol, AppForm, AppInput} from '..';
import {Input, Button} from 'react-native-elements';
import {functionCallerService} from '../../services';
import { View } from 'react-native';


interface Props{
  isRegisteredSuccessfully: boolean;
  isRegistering: boolean;
  registeredEmail: string;
  errorMessages: any;
  onSubmit: (event: any) => void;
  onInputChange: (event: any) => void;
  onLoginButtonClick: (event: any) => void;
}

const RegisterScreen: React.FC<Props> = ({
  isRegisteredSuccessfully, 
  isRegistering, 
  registeredEmail, 
  errorMessages, 
  onSubmit, 
  onInputChange, 
  onLoginButtonClick
}) => {
  
  const firstNameRef = useRef();
  const lastNameRef = useRef();
  const emailRef = useRef();

  const call = functionCallerService.setCallerName('register-screen');
  
  function handleSubmit(event){
    event.preventDefault();
    call('submit', onSubmit, {
      firstName: firstNameRef.current.value,
      lastName: lastNameRef.current.value,
      email: emailRef.current.value,
    })
  }

  function handleInputChange(event){
    call("input-change", onInputChange, {
      inputName: event.target.name
    });
  }

  function handleLoginButtonClick(){
    call('login-button-click', onLoginButtonClick, {
      registeredEmail: registeredEmail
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

  const errors = errorMessages || {};

  function RegisterSuccessfully()
  {
    return(
      <View>
        Thông tin tài khoản đã được gửi đến email của bạn. <br/><br/>
        <Button onPress={handleLoginButtonClick} title="Đăng Nhập" />  
      </View>
    )
  }

  function RegisterForm(){
    return(
      <View>
        <Input placeholder='Họ' label='Họ' onChangeText={(value) => {handleInputChange('')}} />
        {/* 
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
        */}
      </View>
    );
  }

  return (
    <View>
      {isRegisteredSuccessfully ? (
        RegisterSuccessfully()
      ) : (
        RegisterForm()
      )}
    </View>
  );
}

export {RegisterScreen};