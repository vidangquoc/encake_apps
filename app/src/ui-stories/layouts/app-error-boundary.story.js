import React, {useState} from 'react';
import {storiesOf} from '@storybook/react';
import {IonButton} from '@ionic/react';

import {AppErrorBoundary} from '../../ui';
import {AppDecorator} from '../decorators/decorators.deco';

storiesOf('Layout', module)
.addDecorator(AppDecorator)
.add('App Error Boundary', () => <AppErrorBoundaryTest/>)
;

function AppErrorBoundaryTest(){
  
  const [showErroneousComponent, setErroneousComponent] = useState(false);

  const throwError=()=>{
    setErroneousComponent(true);
  }

  const AnErrorComponent=()=>{
    throw new Error("A test error!");
  }

  return (
    <AppErrorBoundary>
      <div style={{padding: '2em'}}>
        <IonButton onClick={throwError}>
          Throw Error
        </IonButton>
        {showErroneousComponent && <AnErrorComponent/> }
      </div>
    </AppErrorBoundary>
  );
}