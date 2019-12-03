import React, {useEffect, useState, Fragment} from 'react';
import {View, Text} from 'react-native';
import {ButtonNormal, ButtonSmall} from '../../common/app-buttons';
import {functionCallerService} from '../../../services/function-caller.service';
import {TextError} from '../../common/app-texts';
import {AppInput} from '../../common/app-input';
import {logService as logger} from '../../../services/log.service';
import {formStyle} from '../../styles/form.style';

interface Props{
  isLogging: boolean;
  errorMessage: string;
  initialEmail: string;
  onSubmit: (data: any) => void;
  onRegisterButtonClick: (data: any) => void;
  onForgotPasswordButtonClick: (data: any) => void;
}

const LoginScreen: React.FC<Props> = ({
  isLogging, 
  errorMessage, 
  initialEmail,
  onSubmit, 
  onRegisterButtonClick, 
  onForgotPasswordButtonClick
}) => {

  logger.log("RENDER: LoginScreen")

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('')

  //Update states from props
  useEffect(() => {
    setError(() => { return errorMessage; })
  }, [errorMessage]);
  
  useEffect(() => {
    setFormData((data) => { return {...data, email: initialEmail} })
  }, [initialEmail]);
  //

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
          defaultValue={initialEmail}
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
          secureTextEntry={true} 
        />
      </View>
      
      <Fragment>
        {errorMessage &&
          <View style={[formStyle.group, formStyle.leftPadding]} >
            <TextError>
              {error}
            </TextError>
          </View>
        }
      </Fragment>

      <View style={[formStyle.group, formStyle.leftPadding]} >
        <Text>
          <ButtonNormal 
            title='Đăng Nhập'
            onPress={handleSubmit}
            disabled={isLogging}
            loading={isLogging}
            style={{minWidth: 110}}
          />
        </Text>
        <Text style={{paddingLeft: 20}}>
          <ButtonSmall
            title='Quên mật khẩu?'
            onPress={handleForgotPasswordButtonClick}
            type='outline'
          />
        </Text>
      </View>

      <View style={[formStyle.group, formStyle.leftPadding]} >
        <Text>
          <ButtonSmall
            title='Đăng kí tài khoản'
            onPress={handleRegisterButtonClick}
            type='outline'
          />
        </Text>
      </View>

    </View>
  );
}

export {LoginScreen}