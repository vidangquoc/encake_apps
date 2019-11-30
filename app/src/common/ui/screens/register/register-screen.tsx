import React, {useState, useCallback, useContext} from 'react';
import {View, Text} from 'react-native';
import {Button} from 'react-native-elements';
import {functionCallerService} from '../../../services/function-caller.service';
import {AppText} from '../../common/app-text';
import {registerStyle as style} from './register-style';
import {AppInput} from '../../form/app-input';
//import {Dimensions, PixelRatio} from 'react-native';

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
  onLoginButtonClick
}) => {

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


  /*
  const {height, width} = Dimensions.get('screen');

  return (
    <View style={{width: 350, height: 300, backgroundColor: 'red'}}>
      <AppText>Register Screen Is  Here OK</AppText>
      <AppText> Width: {width}, height: {height}</AppText>
      <AppText>Pixel Ratio {PixelRatio.get()}</AppText>
      <AppInput />
    </View>
  );
*/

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
              keyboardType='email-address'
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

export {RegisterScreen};