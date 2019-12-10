import React, {useState} from 'react';
import { storiesOf } from '@storybook/react';
import {IonPage, IonContent, IonItem, IonLabel, IonInput, IonButton} from '@ionic/react';
import {AppInput} from '../../ui';

storiesOf('Sandbox', module)
.add('Ion Input', () => <IonInputSandbox/>);

function IonInputSandbox(){
  const ionInputInit = 'A';
  const [appInputInit] = useState('A');
  const [count, setCount] = useState(0);

  function changeState(){
    setCount(count + 1); 
  }

  return (
    <IonPage>
      <IonContent>
        <h1>Inputs</h1>
        <IonItem>
          <IonLabel position='stacked'>Ion Input</IonLabel>
          <IonInput value={ionInputInit}></IonInput>
        </IonItem>
        <IonItem>
          <IonLabel position='stacked'>App Input</IonLabel>
          <AppInput defaultValue={appInputInit}></AppInput>
        </IonItem>
        <div className='ion-padding-top'>
          <IonButton onClick={changeState}>Change State</IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
}