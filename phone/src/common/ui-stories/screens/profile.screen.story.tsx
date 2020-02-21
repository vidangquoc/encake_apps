import React from 'react';
import {storiesOf} from '../StoriesOf';
import {action} from '@storybook/addon-actions';
import {LoggedLayoutDecorator} from '../decorators/decorators.deco';
import {ProfileScreen} from '../../ui/screens/profile/profile.screen';
import {User} from '../../models/user';

const props = function(){
  return {
    isLoading: false,
    isSubmitting: false,
    user: Object.assign(new User(), {
      firstName: 'Vi',
      middleName: 'Quoc',
      lastName: 'Dang',
      email: 'dangquocvi@gmail.com',
      gender: 'male',
      password: 'secret',
      passwordConfirmation: 'secret',
    }),
    errorMessages: {},
    onSubmit: action('Submit')
  }
};

storiesOf('Screens.Profile', module)
.addDecorator(LoggedLayoutDecorator)
.add('Default', () => {
  return <ProfileScreen {...props()} />
})
/*
.add('With Errors', () => {
  const errorMessages = {
    content: 'Hay nhap noi dung',
    pointType: 'Hay chon tu loai',
    meaning: 'Hay nhap nghia tieng Viet',
    'mainExample.content': 'Hay nhap vi',
    'mainExample.meaning': 'Hay nhap nghia vi du',
  }
  return <PointForm {...props} errorMessages={errorMessages} />
})
.add('Edit Point', () => {
  return <PointForm {...props} point={interpret} mode='edit' />
})
.add('Not Ready', () => {
  return <PointForm {...props} point={interpret} isReady={false} />
})
.add('Submitting', () => {
  return <PointForm {...props} point={interpret} isSubmitting={true} />
})
*/