import React from 'react'
import {IonPage} from '@ionic/react';
import {AppErrorBoundary} from './app-error-boundary';

function AnonymousLayout(props){
    return (
      <IonPage>
        <AppErrorBoundary>
          {props.children}
        </AppErrorBoundary>
      </IonPage>    
    )
}

export {AnonymousLayout}