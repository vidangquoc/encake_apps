import React from 'react';
import {storiesOf} from '@storybook/react';
import { action } from '@storybook/addon-actions';
import {AnonymousLayoutDecorator} from '../decorators/decorators.deco';
import {LoginScreen} from '../../common/ui/screens/login/login-screen';

const initProps = ()=> {
  return{
  }
}

storiesOf('Screens.Login', module)
.addDecorator(story => AnonymousLayoutDecorator(story))
.add('Default', () => {
  return <LoginScreen {...initProps()} />
})
.add('With error messages', () => {
  const errorMessages = {
    firstName: 'Hãy nhập tên',
    lastName: 'Hãy nhập họ',
    email: 'Hãy nhập email'
  }
  return <LoginScreen {...initProps()} errorMessages={errorMessages} />
})
.add('Registering', () => {
  return <LoginScreen {...initProps()} isRegistering={true} />
})
.add('Registered Successfully', () => {
  return <LoginScreen {...initProps()} isRegisteredSuccessfully={true} registeredEmail='dangquocvi@gmail.com' />
})