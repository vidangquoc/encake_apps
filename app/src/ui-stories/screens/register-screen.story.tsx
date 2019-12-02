import React from 'react';
import {storiesOf} from '@storybook/react';
import { action } from '@storybook/addon-actions';
import {AnonymousLayoutDecorator} from '../decorators/decorators.deco';
import {RegisterScreen} from '../../common/ui/screens/register/register-screen';

const initProps = ()=> {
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

storiesOf('Screens.Register', module)
.addDecorator(story => AnonymousLayoutDecorator(story))
.add('Default', () => {
  return <RegisterScreen {...initProps()} />
})
.add('With error messages', () => {
  const errorMessages = {
    firstName: 'Hãy nhập tên',
    lastName: 'Hãy nhập họ',
    email: 'Hãy nhập email'
  }
  return <RegisterScreen {...initProps()} errorMessages={errorMessages} />
})
.add('Registering', () => {
  return <RegisterScreen {...initProps()} isRegistering={true} />
})
.add('Registered Successfully', () => {
  return <RegisterScreen {...initProps()} isRegisteredSuccessfully={true} registeredEmail='dangquocvi@gmail.com' />
})