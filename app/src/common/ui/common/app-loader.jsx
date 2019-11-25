import React from 'react';
import {IonRow, IonSpinner} from '@ionic/react';

export default function AppLoader(){
  return (
    <IonRow className="full-height ion-justify-content-center ion-align-items-center" >
      <IonSpinner name='crescent' />
    </IonRow>
  )
}

export {AppLoader}
