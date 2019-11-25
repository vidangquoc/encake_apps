import React from 'react';
import { storiesOf } from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {Login} from '../ui';
import {AnonymousLayoutDecorator} from './decorators/decorators.deco';

function initProps(){
  return {
    errorMessage: '',
    initialEmail: '',
    isLogging: false,
    onSubmit: action('Submit'),
    onInputChange: action('Input Change'),
    onRegisterButtonClick: action('Register Button Clicked'),
    onForgotPasswordButtonClick: action('Forgot Password Button Click')
  }
};

storiesOf('Login', module)
.addDecorator(story => AnonymousLayoutDecorator(story))
.add('Default', () => {
  return <Login {...initProps()} errorMessage='' />
})
.add('With Error Message  ', () => {
  return <Login {...initProps()} errorMessage='Invalid email or password' />
})
.add('With Initial Email ', () => {
  return <Login {...initProps()} initialEmail = "email@example.com" />
})
.add('Logging In', () => {
  return <Login {...initProps()} isLogging={true} />
});
