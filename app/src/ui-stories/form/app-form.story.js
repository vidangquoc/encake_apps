import React, { useRef, useState } from 'react';
import { storiesOf } from '@storybook/react';

import PaddingDecorator from '../decorators/padding.deco';
import AppForm from '../../ui/form/app-form';
import AppInput from '../../ui/form/app-input';
import {IonList, IonItem, IonLabel} from '@ionic/react';

storiesOf('Form', module)
.addDecorator(story => PaddingDecorator(story))
.add('App Form', () => { 
  return <AppFormTest/>
});

function AppFormTest(){

  const input1Ref = useRef(null);
  const input2Ref = useRef(null);

  function handleSubmit(event){
    event.preventDefault();
  }

  return(
    <AppForm onSubmit={handleSubmit} >
      <IonList>
        <IonItem>
          <IonLabel>Input 1</IonLabel>
          <AppInput ref={input1Ref}/>
        </IonItem>
        <IonItem>
          <IonLabel>Input 2</IonLabel>
          <AppInput ref={input2Ref} />
        </IonItem>
      </IonList>
    </AppForm>
  );
}