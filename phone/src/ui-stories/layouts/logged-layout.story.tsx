import React, {useState} from 'react';
import {Text, Button, View} from 'react-native';
import {storiesOf} from '../StoriesOf';
import {AppRootDecorator} from '../decorators/';
import {LoggedLayout} from '../../common/ui/layouts/logged-layout';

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
.add('Logged Layout Error', () => (<LoggedLayout {...props}><ErrorCom/></LoggedLayout>))

const ErrorCom = () => {
  const [showErrorCom, setShowErrorCom] = useState(false);
  const ErrorCom = () => {
    throw new Error('TEST ERROR')
  }
  const showErrorComp = () => {
    setShowErrorCom(true);
  }
  return (<View>
    {!!showErrorCom && <ErrorCom/>}
    <Button onPress={showErrorComp} title="Make Error" />
  </View>)
}