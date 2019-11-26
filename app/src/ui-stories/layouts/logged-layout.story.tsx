import React, {useState} from 'react';
import {action} from '@storybook/addon-actions';
import {storiesOf} from '@storybook/react';
import {AppRootDecorator} from '../decorators/';
import {LoggedLayout} from '../../common/ui';
import {Text, Button} from 'react-native';

const props = {
  isLoggingOut: false,
  isAuthenticating: false,
}

storiesOf('Layout.LoggedLayout', module)
.addDecorator(AppRootDecorator)
.add('Default', () => (
  <LoggedLayout {...props} >
    <Text>Main Content</Text>
  </LoggedLayout>
))
.add('Logging Out', () => (
  <LoggedLayout {...props} isLoggingOut={true} >
    <Text>Main Content</Text>
  </LoggedLayout>
))
.add('Authenticating', () => (
  <LoggedLayout {...props} isAuthenticating={true} >
    <Text>Main Content</Text>
  </LoggedLayout>
))
.add('Logged Layout Error', () => {
  const [showErrorCom, setShowErrorCom] = useState(false);
  const ErrorCom = () => {
    throw new Error('TEST ERROR')
  }
  const showErrorComp = () => {
    setShowErrorCom(true);
  }
  return (<LoggedLayout {...props}>
    {showErrorCom && <ErrorCom/>}
    <Button onPress={showErrorComp} title="Make Error" />
  </LoggedLayout>)
})