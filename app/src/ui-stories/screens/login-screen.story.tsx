import React from 'react';
import {storiesOf} from '@storybook/react';
import { action } from '@storybook/addon-actions';
import {AnonymousLayoutDecorator} from '../decorators/decorators.deco';
import {LoginScreen} from '../../common/ui/screens/login/login-screen';

function initProps(){
  return {
    errorMessage: '',
    isLogging: false,
    initialEmail: '',
    onSubmit: action('Submit'),
    onRegisterButtonClick: action('Register Button Clicked'),
    onForgotPasswordButtonClick: action('Forgot Password Button Click')
  }
};

storiesOf('Screens.LoginScreen', module)
.addDecorator(story => AnonymousLayoutDecorator(story))
.add('Default', () => {
  return <LoginScreen {...initProps()} errorMessage='' />
})
.add('With Error Message  ', () => {
  return <LoginScreen {...initProps()} errorMessage='Invalid email or password' />
})
.add('With Initial Email ', () => {
  return <LoginScreen {...initProps()} initialEmail = "email@example.com" />
})
.add('Logging In', () => {
  return <LoginScreen {...initProps()} isLogging={true} />
});