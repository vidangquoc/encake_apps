import React from 'react';
import {storiesOf} from '@storybook/react';
import {AnonymousLayoutDecorator} from './decorators/decorators.deco';

import {Register} from '../ui/';
import { action } from '@storybook/addon-actions';

let initProps = ()=> {
  return{
    isRegistering: false,
    registeredEmail: '',
    errorMessages: {},
    isRegisteredSuccessfully: false,
    onSubmit: action('submit'),
    onInputChange: action('input change'),
    onLoginButtonClick: action('login button clicked'),
  }
}

storiesOf('Register', module)
.addDecorator(story => AnonymousLayoutDecorator(story))
.add('Default', () => {
  return <Register {...initProps()} />
})
.add('With error messages', () => {
  const errorMessages = {
    firstName: 'Hãy nhập tên',
    lastName: 'Hãy nhập họ',
    email: 'Hãy nhập email'
  }
  return <Register {...initProps()} errorMessages={errorMessages} />
})
.add('Registering', () => {
  return <Register {...initProps()} isRegistering={true} />
})
.add('Registered Successfully', () => {
  return <Register {...initProps()} isRegisteredSuccessfully={true} registeredEmail='dangquocvi@gmail.com' />
})