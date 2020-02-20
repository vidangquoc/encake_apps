import React, {useState, useCallback, useEffect} from 'react';
import {View} from 'react-native';
import {functionCallerService} from '../../../services/function-caller.service';
import {TextNormal, TextBig2} from '../../common/app-texts';
import {AppInput} from '../../common/app-input';
import {ButtonNormal} from '../../common/app-buttons';
import {logService as logger} from '../../../services/log.service';
import {formStyle} from '../../styles/form.style';
import {profileStyle as style} from './profile.style';
import {User} from '../../../models/user';

interface Props{
  //isRegisteredSuccessfully: boolean;
  //isRegistering: boolean;
  //registeredEmail: string;
  isLoading: boolean;
  isSubmitting: boolean;
  user: User;
  errorMessages: any;
  onSubmit: (data: any) => void;
  //onLoginButtonClick: (data: any) => void;
}

const ProfileScreen: React.FC<Props> = ({
  //isRegisteredSuccessfully, 
  //isRegistering, 
  //registeredEmail,
  isLoading, 
  isSubmitting,
  user,
  errorMessages,
  onSubmit, 
  //onLoginButtonClick
}) => {

  logger.log("RENDER: ProfileScreen")

  /*
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
  });
  */

  /*
  const [errors, setErrors] = useState(errorMessages)
  useEffect(() => {
    setErrors(() => { return errorMessages; })
  }, [errorMessages]);

  const call = functionCallerService.setCallerName('register-screen');
  
  function handleLoginButtonClick(){
    call('login-button-click', onLoginButtonClick, {
      registeredEmail: registeredEmail
    })
  }
  */

  /*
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
  */

  const [errors, setErrors] = useState(errorMessages)
  useEffect(() => {
    setErrors(() => { return errorMessages; })
  }, [errorMessages]);

  const call = functionCallerService.setCallerName('profile-screen');
  function handleSubmit(){
    call('submit', onSubmit, user)
  }

 const handleInputChange = useCallback((inputName, inputValue) => {
    //setFormData((s) => {
    //  return {...s, [inputName]: inputValue }
    //});
    user[inputName] = inputValue;

    setErrors((e: any) => { return {...e, [inputName]: null} });
  }, [user])

  return(
    <View>
      <View style={[formStyle.group]}>
        <TextBig2>Hình đại diện</TextBig2>
        
      </View>
      <View style={[formStyle.group]}>
        <View style={style.namePart}>
          <AppInput 
            label='Họ' 
            errorMessage={errors.lastName} 
            value={user.lastName} 
            onChangeText={(val) => {handleInputChange('lastName', val)}} 
          />
        </View>
        <View style={style.namePart}>
          <AppInput 
            label='Tên Lót' 
            errorMessage={errors.middleName} 
            value={user.middleName} 
            onChangeText={(val) => {handleInputChange('middleName', val)}} 
          />
        </View>
        <View style={style.namePart}>
          <AppInput 
            label='Tên'
            errorMessage = {errors.firstName} 
            value={user.firstName} 
            onChangeText={(val) => {handleInputChange('firstName', val)}} 
          />
        </View>
      </View>

      <View style={formStyle.group}>
        <AppInput 
            label='Email'
            errorMessage = {errors.email} 
            value={user.email} 
            onChangeText={(val) => {handleInputChange('email', val)}} 
            keyboardType='email-address'
        />
      </View>

      <View style={formStyle.group}>
        <AppInput 
            label='Mật Khẩu'
            errorMessage = {errors.password} 
            value={user.password} 
            onChangeText={(val) => {handleInputChange('password', val)}}
            secureTextEntry={true}
        />
      </View>

      <View style={formStyle.group}>
        <AppInput 
            label='Lập Lại Mật Khẩu'
            errorMessage = {errors.password} 
            value={user.password} 
            onChangeText={(val) => {handleInputChange('password', val)}}
            secureTextEntry={true}
        />
      </View>

      <View style={[formStyle.group, formStyle.leftPadding]} >
          <ButtonNormal 
            title='Cập Nhật'
            onPress={handleSubmit}
            disabled={isSubmitting}
            loading={isSubmitting}
            buttonStyle={{minWidth: 100}}
          />
      </View>
    </View>
  );
  
}

export {ProfileScreen};