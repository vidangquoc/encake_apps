import React, {useState} from 'react';
import {action} from '@storybook/addon-actions';
import {storiesOf} from '@storybook/react';
//import {AppDecorator} from '../decorators/decorators.deco';
import {LoggedLayout} from '../../common/ui';
import {Text} from 'react-native';
//import {LoggedLayout, AppButton} from '../../ui';

const props = {
  isLoggingOut: false,
  isAuthenticating: false,
}

storiesOf('Layout.LoggedLayout', module)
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
/*
storiesOf('Layout.LoggedLayout', module)
.addDecorator(AppDecorator)
.add('Logged Layout Loading', () => { return <LoggedLayout isLoggedIn={false} /> })
.add('Logged Layout Logged', () => { return <LoggedLayout isLoggedIn={true} />})
.add('Logged Layout Error', () => {
  const [showErrorCom, setShowErrorCom] = useState(false);
  const ErrorCom = () => {
    throw new Error('TEST ERROR')
  }
  const showErrorComp = () => {
    setShowErrorCom(true);
  }
  return (<LoggedLayout isLoggedIn={true}>
    {showErrorCom && <ErrorCom/>}
    <AppButton onClick={showErrorComp}>Make Error</AppButton>
  </LoggedLayout>)
})
;
*/
