import React, {useRef, useState} from 'react';
import { storiesOf } from '@storybook/react';
import {IonRow, IonItem, IonButton, IonLabel} from '@ionic/react';
import {AppInput} from '../../ui';
import {AppDecorator} from '../decorators/decorators.deco';

storiesOf('Form', module)
.addDecorator(story => AppDecorator(story))
.add('App Input Default Value', DefaultValue)
.add('App Input On Change', OnChange)
;

function DefaultValue(props){
  const [defaultValue, setDefaultValue] = useState(1000);
  return (
    <IonRow>
      <IonItem>
        <IonLabel position="floating">Current Default: {defaultValue}</IonLabel>
        <AppInput defaultValue={defaultValue}/>
      </IonItem>
      <IonButton onClick={()=>{ setDefaultValue((Math.random()*10000).toFixed())}}>Change Default</IonButton>
    </IonRow>
  );
}

function OnChange(props){
  const [value, setValue] = useState();
  const inputRef = useRef();

  function handleChange(event){
  //  console.log(event.target.value);
  }

  function getValue(){
    setValue(inputRef.current.value)
  }

  return (
    <IonRow>
      <IonItem>
        <IonLabel position="floating">Value: ({value})</IonLabel>
        <AppInput ref={inputRef}  debounce={2000}/>
      </IonItem>
      <IonButton onClick={getValue}>Get Value</IonButton>
    </IonRow>
  );
}