import React, {useContext, useState, Fragment} from 'react';
import {storiesOf} from '../StoriesOf';
import {Button, TextInput} from 'react-native';

import {AppRoot} from '../../ui/layouts/app-root';
import {AjaxErrorResponse} from '../../classes/ajax-error-response';
import {AppRootDecorator} from '../decorators/decorators.deco';
import {eventManager} from '../../services/event-manager';

storiesOf('Layout', module)
.addDecorator(AppRootDecorator)
.add('App Root', () => <AppRootTest/>);

const  AppRootTest = () => {
  
  const [state, setState] = useState({
    toastMessage: 'The message',
    toastDuration: "1000",
    toastColor: "green",
  });

  const showToast = ()=> {
    const message = state.toastMessage;
    const duration = parseInt(state.toastDuration);
    const color = state.toastColor;
    eventManager.emitGlobal('OPEN_TOAST', {message, duration, color});
  }

  const showErrorToast = () => {
    const error = new AjaxErrorResponse("Network Error");
    const duration = parseInt(state.toastDuration);
    eventManager.emitGlobal('HANDLE_ERROR', {error: error, toastDuration: duration});
  }

  const showErrorBox = () => {
    const error = new AjaxErrorResponse("Network Error");
    eventManager.emitGlobal('HANDLE_ERROR', {error: error, showErrorBox: true});
  }

  const logError = () => {
    const error = new Error('A test Error');
    const info = {info: 'some extra info'};
    eventManager.emitGlobal('LOG_ERROR', {error: error, info: info});
  }

  const handleChangeText = (inputName: string, inputValue: string) => {
    setState({...state, [inputName]: inputValue})
  }
  
  return (
    <Fragment>
        <TextInput value={state.toastMessage} onChangeText={(value) => {handleChangeText('toastMessage', value)}} placeholder="Message"  />
        <TextInput value={state.toastDuration} onChangeText={(value) => {handleChangeText('toastDuration', value)}} placeholder="duration" />
        <TextInput value={state.toastColor} onChangeText={(value) => {handleChangeText('toastColor', value)}} placeholder="color" />
        <Button onPress={showToast} title="Show Toast"></Button>
        <Button onPress={showErrorToast} title="Show Error Toast"></Button>
        <Button onPress={showErrorBox} title="Show Error Box"></Button>
        <Button onPress={logError} title="Log Error"></Button>
        {/*<Button onPress={reload} title="Reload"></Button>*/}
    </Fragment>
  );
}