import React from 'react';
import { storiesOf } from '@storybook/react';
import {IonPage} from '@ionic/react';

storiesOf('Sandbox', module)
.add('App Content', () => <Sandbox/>);

function Sandbox(){
  
  return (
    <IonPage>
        <h1>This is the sandbox where you play</h1>
    </IonPage>
  );
}