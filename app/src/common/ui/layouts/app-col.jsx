import React from 'react';
import {IonCol} from '@ionic/react';

export default function AppCol(props)
{
  return (
    <IonCol size-md="6" size-lg="5" size-xs="12">
      {props.children}
    </IonCol>
  );
}

export {AppCol}