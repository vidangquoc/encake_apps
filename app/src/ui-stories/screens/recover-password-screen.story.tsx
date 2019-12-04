import React from 'react';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {AnonymousLayoutDecorator} from '../decorators/decorators.deco';
import {RecoverPasswordScreen} from '../../common/ui/screens/recover-password/recover-password.screen';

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

storiesOf('Screens.RecoverPassword', module)
.addDecorator(story => AnonymousLayoutDecorator(story))
.add('Default', () => {
  return <RecoverPasswordScreen {...initProps()} />
})
.add('Init Email', () => {
  return <RecoverPasswordScreen {...initProps()} initialEmail = 'example@email.com' />
})
.add('Error Message', () => {
  return <RecoverPasswordScreen {...initProps()} errorMessage="Hãy nhập email" />
})
.add('Recovering', () => {
  return <RecoverPasswordScreen {...initProps()} isRecovering={true} />
})
.add('Password sent', () => {
  return <RecoverPasswordScreen {...initProps()} isPasswordSent={true} recoveredEmail='recovered@email.com' />
});