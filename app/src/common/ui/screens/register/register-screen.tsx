import React, {useState, useCallback, useEffect} from 'react';
import {View} from 'react-native';
import {Button} from 'react-native-elements';
import {functionCallerService} from '../../../services/function-caller.service';
import {TextNormal} from '../../common/app-texts';
import {registerStyle as style} from './register-style';
import {AppInput} from '../../common/app-input';
import {ButtonNormal} from '../../common/app-buttons';
import {logService as logger} from '../../../services/log.service';
import {formStyle} from '../../styles/form.style';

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

  logger.log("RENDER: RegisterScreen")

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
  });

  const [errors, setErrors] = useState(errorMessages)
  useEffect(() => {
    setErrors(() => { return errorMessages; })
  }, [errorMessages]);

  const call = functionCallerService.setCallerName('register-screen');
  
  function handleSubmit(){
    call('submit', onSubmit, formData)
  }

  const handleInputChange = useCallback( (inputName, inputValue) => {
    setFormData((s) => {
      return {...s, [inputName]: inputValue }
    });
    setErrors((e) => { return {...e, [inputName]: null} })
  }, [])

  function handleLoginButtonClick(){
    call('login-button-click', onLoginButtonClick, {
      registeredEmail: registeredEmail
    })
  }

  function RegisterSuccessfully()
  {
    return(
      <View style={style.successNotification }>
        <TextNormal style={style.successNotificationText} >
          Thông tin tài khoản đã được gửi đến email của bạn.
        </TextNormal>
        <View>
          <ButtonNormal onPress={handleLoginButtonClick} title="Đăng Nhập" />
        </View>
      </View>
    )
  }

  function RegisterForm(){
    return(
      <View>

        <View style={[formStyle.group]}>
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

        <View style={formStyle.group}>
          <AppInput 
              label='Email'
              errorMessage = {errors.email} 
              value={formData.email} 
              onChangeText={(val) => {handleInputChange('email', val)}} 
              keyboardType='email-address'
          />
        </View>

        <View style={[formStyle.group, formStyle.leftPadding]} >
            <ButtonNormal 
              title='Đăng Kí'
              onPress={handleSubmit}
              disabled={isRegistering}
              loading={isRegistering}
              buttonStyle={{width: 100}}
            />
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