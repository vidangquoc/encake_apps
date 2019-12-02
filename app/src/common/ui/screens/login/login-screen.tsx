import React, {useEffect, useState} from 'react';
import {View, Text} from 'react-native';
import {Button} from 'react-native-elements';
import {functionCallerService} from '../../../services/function-caller.service';
import {TextNormal} from '../../common/app-texts';
import {AppInput} from '../../common/app-input';
import {logService as logger} from '../../../services/log.service';
import {formStyle} from '../../styles/form';
//import {loginStyle as style} from './login-style';

interface Props{
  isLogging: boolean;
  errorMessage: string;
  onSubmit: (data: any) => void;
  onRegisterButtonClick: (data: any) => void;
  onForgotPasswordButtonClick: (data: any) => void;
}

const LoginScreen: React.FC<Props> = ({
  isLogging, 
  errorMessage, 
  onSubmit, 
  onRegisterButtonClick, 
  onForgotPasswordButtonClick
}) => {

  logger.log("RENDER: LoginScreen")

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [error, setError] = useState(errorMessage)
  useEffect(() => {
    setError(() => { return errorMessage; })
  }, [errorMessage]);

  const call = functionCallerService.setCallerName('login-ui');

  const handleSubmit = () => {
    call('submit', onSubmit, formData)
  }

  const handleInputChange = (inputName, inputValue) => {
    setFormData((s) => {
      return {...s, [inputName]: inputValue }
    });
    setError((e) => { return '' })
  }

  const handleRegisterButtonClick = () => {
    call('register-link-click', onRegisterButtonClick);
  }

  const handleForgotPasswordButtonClick = () => {
    call('forgot-password-link-click', onForgotPasswordButtonClick, {email: formData.email})
  }

  return (
    <View>

      <View style={formStyle.group} >
        <AppInput 
          label='Email' 
          value={formData.email} 
          onChangeText={(val) => {handleInputChange('email', val)}} 
          keyboardType='email-address'
        />
      </View>

      <View style={formStyle.group} >
        <AppInput 
          label='Mật khẩu' 
          value={formData.password} 
          onChangeText={(val) => {handleInputChange('password', val)}} 
          keyboardType='visible-password'
        />
      </View>
      
      {errorMessage &&
        <View style={[formStyle.group, formStyle.leftPadding]} >
          <TextNormal>
            {errorMessage}
          </TextNormal>
        </View>
      }

      <View style={[formStyle.group, formStyle.leftPadding]} >
        <Text>
          <Button 
            title='Đăng Nhập'
            onPress={handleSubmit}
            disabled={isLogging}
            loading={isLogging}
          />
        </Text>
        <Text>
          <Button
            title='Quên mật khẩu?'
            onPress={handleForgotPasswordButtonClick}
          />
        </Text>
      </View>

      <View style={[formStyle.group, formStyle.leftPadding]} >
        <Text>
          <Button
            title='Đăng kí tài khoản'
            onPress={handleRegisterButtonClick}
          />
        </Text>
      </View>

    </View>
  );
}

export {LoginScreen}