import React, {useContext, useState} from 'react';
//import {storiesOf} from '@storybook/react';
import {storiesOf} from '../StoriesOf';
import {Button, TextInput} from 'react-native';

import {AppRoot} from '../../common/ui/layouts/app-root';
import {appRootController} from '../../common/controllers/app-root.ctl';
import {AjaxErrorResponse} from '../../common/classes/ajax-error-response';
import {AppRootDecorator} from '../decorators/decorators.deco';

storiesOf('Layout', module)
.addDecorator(AppRootDecorator)
.add('App Root', () => <AppRootTest/>);

const  AppRootTest = () => {
  
  const appRootStore = useContext(appRootController);
  const [state, setState] = useState({
    toastMessage: 'The message',
    toastDuration: "1000",
    toastColor: "primary",
  });

  const showToast = ()=> {
    const message = state.toastMessage;
    const duration = parseInt(state.toastDuration);
    const color = state.toastColor;
    appRootStore.openToast({message, duration, color});
  }

  const handleAjaxError = () => {
    const error = new AjaxErrorResponse("Network Error");
    const duration = parseInt(state.toastDuration);
    appRootStore.handleAjaxError({error, duration})
  }

  const logError = () => {
    const error = new Error('A test Error');
    const info = {info: 'some extra info'};
    appRootStore.logError({error, info});
  }

  const handleChangeText = (inputName: string, inputValue: string) => {
    setState({...state, [inputName]: inputValue})
  }
  
  return (
    <AppRoot>
        <TextInput value={state.toastMessage} onChangeText={(value) => {handleChangeText('toastMessage', value)}} placeholder="Message"  />
        <TextInput value={state.toastDuration} onChangeText={(value) => {handleChangeText('toastDuration', value)}} placeholder="duration" />
        <TextInput value={state.toastColor} onChangeText={(value) => {handleChangeText('toastColor', value)}} placeholder="color" />
        <Button onPress={showToast} title="Show Toast"></Button>
        <Button onPress={handleAjaxError} title="Show Ajax Error"></Button>
        <Button onPress={logError} title="Log Error"></Button>
        {/*<Button onPress={reload} title="Reload"></Button>*/}
    </AppRoot>
  );
}