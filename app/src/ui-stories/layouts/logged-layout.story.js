import React, {useState} from 'react';
import { storiesOf } from '@storybook/react';
import {AppDecorator} from '../decorators/decorators.deco';
import {LoggedLayout, AppButton} from '../../ui';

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

