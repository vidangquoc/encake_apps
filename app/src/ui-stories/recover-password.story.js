import React from 'react';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {AnonymousLayoutDecorator} from './decorators/decorators.deco';
import {RecoverPassword} from '../ui';

const initProps = function()
{
  return {
    isRecovering: false,
    isPasswordSent: false,
    initialEmail: '',
    recoveredEmail: '',
    errorMessage: '',
    onSubmit: action('Submit'),
    onInputChange: action('Input Change'),
    onLoginButtonClick: action('Login Button Clicked'),
  }
};

storiesOf('RecoverPassword', module)
.addDecorator(story => AnonymousLayoutDecorator(story))
.add('Default', () => {
  return <RecoverPassword {...initProps()} />
})
.add('Init Email', () => {
  return <RecoverPassword {...initProps()} initialEmail = 'example@email.com' />
})
.add('Error Message', () => {
  return <RecoverPassword {...initProps()} errorMessage="Hãy nhập email" />
})
.add('Recovering', () => {
  return <RecoverPassword {...initProps()} isRecovering={true} />
})
.add('Password sent', () => {
  return <RecoverPassword {...initProps()} isPasswordSent={true} recoveredEmail='recovered@email.com' />
});