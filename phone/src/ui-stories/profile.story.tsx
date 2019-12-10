import React from 'react';
import {storiesOf} from '@storybook/react';
import { action } from '@storybook/addon-actions';

import {LoggedLayoutDecorator} from './decorators/decorators.deco';
import {Profile} from '../ui';

const buildProps = () => {
  return {
    isReady: true,
    isUpdating: false,
    user: {
      firstName: 'Vi',
      middleName: 'Quoc',
      lastName: 'Dang',
      email: 'dangquocvi@gmail.com',
    },
    errorMessages: {},
    onSubmit: action('submit'),
    onInputChange: action('input change'),
  };
}

storiesOf('Profile', module)
.addDecorator(LoggedLayoutDecorator)
.add('Not Ready', () => {
  return <Profile {...buildProps()} isReady={false} />
})
.add('With Messages', () => {
  const errorMessages = {
    firstName: 'Hãy nhập tên',
    lastName: 'Hãy nhập họ',
    password: 'Không hợp lệ',
    passwordConfirmation: 'Không khớp',
    gender: 'Hãy chọn giới tính'
  }
  return <Profile {...buildProps()} errorMessages={errorMessages} />
})
.add('Updating', () => {
  return <Profile {...buildProps()} isUpdating={true} />
})
