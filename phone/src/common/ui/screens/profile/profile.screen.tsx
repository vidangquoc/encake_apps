import React, {useState, useCallback, useEffect} from 'react';
import {View, ScrollView, Image} from 'react-native';
import {functionCallerService} from '../../../services/function-caller.service';
import {TextBig, TextError} from '../../common/app-texts';
import {AppInput} from '../../common/app-input';
import {ButtonNormal} from '../../common/app-buttons';
import {formStyle} from '../../styles/form.style';
import {profileStyle as style} from './profile.style';
import {User} from '../../../models/user';
import {AppImageCropper} from '../../common/app-image-cropper/app-image-cropper';
import {Divider} from 'react-native-elements';
import {RadioButtons} from '../../common/app-radio-buttons';
import {AppLoader} from '../../common/app-loader';

interface Props{
  isLoading: boolean;
  isUpdating: boolean;
  isAvatarUploading: boolean;
  user: User;
  errorMessages: any;
  onSubmit: (data: any) => void;
  onAvatarCroppingFinish: (imagePath?: string, image?: File, crop?: any) => void;
  onAvatarDownloadError: (e: any) => void;
  onAvatarCropperError: (e: any) => void;
}

const ProfileScreen: React.FC<Props> = ({
  isLoading, 
  isUpdating,
  isAvatarUploading,
  user,
  errorMessages,
  onSubmit,
  onAvatarCroppingFinish,
  onAvatarCropperError,
  onAvatarDownloadError
}) => {

  const [errors, setErrors] = useState(errorMessages)
  useEffect(() => {
    setErrors(() => { return errorMessages; })
  }, [errorMessages]);

  const call = functionCallerService.setCallerName('profile-screen');
  function handleSubmit(){
    call('submit', onSubmit, user)
  }

 const handleInputChange = useCallback((inputName, inputValue) => {
    user[inputName] = inputValue;
    setErrors((e: any) => { return {...e, [inputName]: null} });
  }, [user])

  if(isLoading){
    return <AppLoader />
  }

  return(
    <ScrollView>
      <View style={style.container}>
        <View style={[formStyle.group]}>
          <View style={[formStyle.leftPadding, style.avatarContainer]}>
            <View style={style.avatarLabelContainer}>
              <TextBig style={formStyle.label}>
                Hình Đại Diện
              </TextBig>
            </View>
            <AppImageCropper
              imageSource = {user.avatar ? user.avatar.source : null}
              cropperContainerWidth={200}
              cropperContainerHeight={200}
              cropBoxWidth={160}
              cropBoxHeight={160}
              croppedImageWidth={400}
              croppedImageHeight={400}
              isUploading={isAvatarUploading}
              onDownLoadError = {onAvatarDownloadError}
              onCropperError = {onAvatarCropperError}
              onPickerError = {onAvatarCropperError}
              onCameraError = {onAvatarCropperError}
              onFinish = {(result) => {onAvatarCroppingFinish(result.imagePath, result.image, result.crop)} }
            />
          </View>
        </View>

        <Divider />

        <View style={[formStyle.group, style.nameFormGroup]}>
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
              editable={false}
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
              errorMessage = {errors.passwordConfirmation} 
              value={user.passwordConfirmation} 
              onChangeText={(val) => {handleInputChange('passwordConfirmation', val)}}
              secureTextEntry={true}
          />
        </View>

        <View style={[formStyle.group, formStyle.leftPadding]} >
          <View style={style.genderContainer}>
            <View style={style.genderLabelContainer}>
              <TextBig style={formStyle.label}>
                Giới Tính
              </TextBig>
            </View>
            <RadioButtons 
              options={[{title: 'Nam', value: 'male'}, {title: 'Nữ', value: 'female'}]} 
              selectedValue={user.gender} 
              onChange={(val) => {handleInputChange('gender', val)}}
              containerStyle={{display: 'flex', flexDirection: 'row', alignItems: 'center'}}
              optionContainerStyle={{paddingLeft: 50, paddingTop: 0}}
            />
            {!!errorMessages.gender && 
              <View style={style.genderErrorMessage}>
                <TextError>{errorMessages.gender}</TextError>
              </View>
            }
            
          </View>
        </View>

        <View style={[formStyle.group, formStyle.leftPadding]} >
            <ButtonNormal 
              title='Cập Nhật'
              onPress={handleSubmit}
              disabled={isUpdating}
              loading={isUpdating}
              buttonStyle={{minWidth: 100}}
            />
        </View>
      </View>
    </ScrollView>
  );
  
}

export {ProfileScreen};