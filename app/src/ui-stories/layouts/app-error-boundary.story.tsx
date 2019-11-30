import React, {useState} from 'react';
import {storiesOf} from '@storybook/react';
import {Button} from 'react-native';
import {AppErrorBoundary} from '../../common/ui/layouts/app-error-boundary';
import {AppRootDecorator} from '../decorators/decorators.deco';

storiesOf('Layout', module)
.addDecorator(AppRootDecorator)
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
        <Button onPress={throwError} title="Throw Error" />
        {showErroneousComponent && <AnErrorComponent/> }
      </div>
    </AppErrorBoundary>
  );
}