import React, {useEffect, useState, Fragment} from 'react';
import {functionCallerService} from '../../../services/function-caller.service';
import {TextNormal, TextError} from '../../common/app-texts';
import {ButtonNormal} from '../../common/app-buttons';
import {AppInput} from '../../common/app-input';
import {View} from 'react-native';
import {formStyle} from '../../styles/form.style';
import {recoverPasswordStyle as style} from './recover-password.style';
import {logService as logger} from '../../../services/log.service';

interface Props{
  isRecovering: boolean;
  isPasswordSent: boolean;
  initialEmail: string;
  recoveredEmail: string;
  errorMessage: string;
  onSubmit: (data: any) => void;
  onLoginButtonClick: (data: any) => void;
}

const RecoverPasswordScreen: React.FC<Props> = ({
  isRecovering,
  isPasswordSent,
  initialEmail,
  recoveredEmail,
  errorMessage,
  onSubmit,
  onLoginButtonClick
}) => {

  logger.log("RENDER: RecoverPasswordScreen")
    
  const call = functionCallerService.setCallerName('recover-password-ui');
  const [email, setEmail] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  //Update states from props
  useEffect(() => {
    setErrorMsg(() => { return errorMessage; })
  }, [errorMessage]);
  
  useEffect(() => {
    setEmail(() => { return initialEmail })
  }, [initialEmail]);
  //

  function handleSubmit(){
    call('submit', onSubmit, {email: email});
  }

  function handleEmailChange(value){
    setErrorMsg('');
    setEmail(value);
  }

  function handleLoginButtonClick(){
    call('login-button-click', onLoginButtonClick, {recoveredEmail})
  }

  function RecoverSuccessfully(){
    return (
      <View style={style.successNotification }>
        <TextNormal style={style.successNotificationText} >
          Mật khẩu mới đã được gửi đến email của bạn.
        </TextNormal>
        <View>
          <ButtonNormal onPress={handleLoginButtonClick} title="Đăng Nhập" />
        </View>
      </View>
    );
  }

  function RecoverPasswordForm(){
    return (
      <View>
        <View style={formStyle.group}>
          <AppInput 
            label='Email'
            value={email} 
            onChangeText={(val) => {handleEmailChange(val)}} 
            keyboardType='email-address'
          />
        </View>

        <Fragment>
          {errorMsg &&
            <View style={[formStyle.group, formStyle.leftPadding]} >
              <TextError>
                {errorMsg}
              </TextError>
            </View>
          }
        </Fragment>

        <View style={[formStyle.group, formStyle.leftPadding]} >
            <ButtonNormal 
              title='Gửi mật khẩu'
              onPress={handleSubmit}
              disabled={isRecovering}
              loading={isRecovering}
              buttonStyle={{minWidth: 130}}
            />
        </View>
      </View>
    );
  }

  return (
    <View>
      {isPasswordSent ? (
        RecoverSuccessfully()
      ) : (
        RecoverPasswordForm()
      )}
    </View>
  );
}

export {RecoverPasswordScreen}