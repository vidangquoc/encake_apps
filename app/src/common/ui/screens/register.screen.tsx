import React, {useState, useCallback, useContext} from 'react';
//import {Button} from 'react-native-elements';
//import {functionCallerService} from '../../services';
import {View, Text} from 'react-native';
//import {registerStyle as style} from './register.style';
//import {AppInput} from '../../ui';
//import { observer } from 'mobx-react-lite';
//import {registerScreenController} from '../../controllers';

export const RegisterScreen = () => {
  return (
    <View>
      <Text style={{fontSize: 20}}>Register Screen</Text>
    </View>
  );
}

/*
interface Props{
  isRegisteredSuccessfully: boolean;
  isRegistering: boolean;
  registeredEmail: string;
  errorMessages: any;
  onSubmit: (data: any) => void;
  //onInputChange: (data: any) => void;
  onLoginButtonClick: (data: any) => void;
}

const RegisterScreen: React.FC<Props> = ({
  isRegisteredSuccessfully, 
  isRegistering, 
  registeredEmail, 
  errorMessages, 
  onSubmit, 
  //onInputChange, 
  onLoginButtonClick
}) => {

  return (
    <View>
      <Text>Register Screen</Text>
    </View>
  );
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
  });

  const call = functionCallerService.setCallerName('register-screen');
  
  function handleSubmit(){
    call('submit', onSubmit, formData)
  }

  const handleInputChange = useCallback( (inputName, inputValue) => {
    setFormData((s) => {
      return {...s, [inputName]: inputValue }
    });
  }, [])

  function handleLoginButtonClick(){
    call('login-button-click', onLoginButtonClick, {
      registeredEmail: registeredEmail
    })
  }

  const errors = errorMessages || {};

  function RegisterSuccessfully()
  {
    return(
      <View style={style.successNotification }>
        <Text style={style.successNotificationText} >
          Thông tin tài khoản đã được gửi đến email của bạn.
        </Text>
        <View>
          <Button onPress={handleLoginButtonClick} title="Đăng Nhập" />
        </View>
      </View>
    )
  }

  function RegisterForm(){
    return(
      <View>

        <View style={[style.namePartContainer, style.formPart]}>
          <View style={style.namePart}>
            <AppInput 
              label='Họ' 
              errorMessage={errors.lastName} 
              value={formData.lastName} 
              onChangeText={(val) => {handleInputChange('lastName', val)}} 
            />
          </View>
          <View style={style.namePart}>
            <AppInput 
              label='Tên'
              errorMessage = {errors.firstName} 
              value={formData.firstName} 
              onChangeText={(val) => {handleInputChange('firstName', val)}} 
            />
          </View>
        </View>

        <View style={style.formPart}>
          <AppInput 
              label='Email'
              errorMessage = {errors.email} 
              value={formData.email} 
              onChangeText={(val) => {handleInputChange('email', val)}} 
          />
        </View>

        <View style={[style.formPart]} >
          <View style={style.buttonContainer}>
            <Button 
              title='Đăng Kí'
              onPress={handleSubmit}
              disabled={isRegistering}
              loading={isRegistering}
            />
          </View>
        </View>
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

export {RegisterScreen, RegisterScreenHoc};
*/