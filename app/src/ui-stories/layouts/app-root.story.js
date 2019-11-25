import React, {useRef} from 'react';
import { storiesOf } from '@storybook/react';
import {IonButton} from '@ionic/react';

import {AppRoot} from '../../ui';
import {AjaxErrorResponse} from '../../logic';
import {eventManager} from '../../common/';
import {AppDecorator} from '../decorators/decorators.deco';

storiesOf('Layout', module)
.addDecorator(AppDecorator)
.add('App Root', () => <AppRootTest/>)
;

function AppRootTest(){
  
  const messageRef = useRef();
  const durationRef = useRef();
  const colorRef = useRef();

  const showToast = ()=> {
    const message = messageRef.current.value;
    const duration = parseInt(durationRef.current.value);
    const color = colorRef.current.value;
    eventManager.emitGlobal('SHOW_TOAST', {message, duration, color});
  }

  const handleAjaxError = () => {
    const error = new AjaxErrorResponse("Network Error");
    var duration = parseInt(durationRef.current.value);
    eventManager.emitGlobal('HANDLE_AJAX_ERROR', {error, duration});
  }

  const logError = () => {
    const error = new Error('A test Error');
    const info = {info: 'some extra info'};
    eventManager.emitGlobal('LOG_ERROR', {error, info});
  }

  const reload = () => {
    eventManager.emitGlobal('RELOAD');
  }
  
  return (
    <AppRoot>
      <div style={{padding: '2em'}}>
        <input ref={messageRef} placeholder="Message" defaultValue="The message" />
        <input ref={durationRef} placeholder="duration" defaultValue="3000" />
        <input ref={colorRef} placeholder="color" defaultValue="success" />
        <br/>
        <IonButton onClick={showToast}>
          Show Toast
        </IonButton>
        <IonButton onClick={handleAjaxError}>
          Show Ajax Error
        </IonButton>
        <IonButton onClick={logError}>
          Log Error
        </IonButton>
        <IonButton onClick={reload}>
          Reload
        </IonButton>
      </div>
    </AppRoot>
  );
}