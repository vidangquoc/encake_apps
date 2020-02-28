import React from 'react';
import {storiesOf} from '../StoriesOf';
import {action} from '@storybook/addon-actions';
import {LoggedLayoutDecorator} from '../decorators/decorators.deco';
import {ProfileScreen} from '../../ui/screens/profile/profile.screen';
import {User} from '../../models/user';
import {UserAvatar} from '../../models/user-avatar';

const props = function(){
  return {
    isLoading: false,
    isUpdating: false,
    isAvatarUploading: false,
    user: Object.assign(new User(), {
      firstName: 'Vi',
      middleName: 'Quoc',
      lastName: 'Dang',
      email: 'dangquocvi@gmail.com',
      gender: 'male',
      password: 'secret',
      passwordConfirmation: 'secret',
      avatar: Object.assign(new UserAvatar(), {
        source: require('../test-data/images/user-avatar/main.jpg'),
        thumbSource: require('../test-data/images/user-avatar/thumb.jpg'),
      })
    }),
    errorMessages: {},
    onSubmit: action('Submit'),
    onAvatarCroppingFinish: (result) => {console.log('Avatar Cropping Finish', result)},
    onAvatarDownloadError: (e) => {console.log('Avatar Download Error', e)},
    onAvatarCropperError: (e) => {console.log('Avatar Cropper Error', e)}
  }
};

storiesOf('Screens.Profile', module)
.addDecorator(LoggedLayoutDecorator)
.add('Default', () => {
  return <ProfileScreen {...props()} />
})
.add('Loading', () => {
  return <ProfileScreen {...props()} isLoading={true} />
})
.add('No Avatar', () => {
  const newProps = props();
  newProps.user.avatar = null;
  return <ProfileScreen {...newProps}  />
})
.add('With Error Messages', () => {
  const errorMessages = {
    firstName: 'Hãy nhập tên',
    lastName: 'Hãy nhập họ',
    gender: 'Hãy chọn giới tính',
    password: 'Mật khẩu không hợp lệ',
    passwordConfirmation: 'Không khớp với mật khẩu',
  }
  return <ProfileScreen {...props()} errorMessages={errorMessages} />
})
.add('Updating', () => {
  return <ProfileScreen {...props()} isUpdating={true} />
})
.add('Uploading Profile', () => {
  return <ProfileScreen {...props()} isAvatarUploading={true} />
})