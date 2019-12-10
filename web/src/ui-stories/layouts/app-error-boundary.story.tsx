import React, {useState} from 'react';
import {storiesOf} from '../StoriesOf';
import {Button, View, Text} from 'react-native';
import {AppErrorBoundary} from '../../common/ui/layouts/app-error-boundary';
import {AppRootDecorator} from '../decorators/decorators.deco';

storiesOf('Layout', module)
.addDecorator(AppRootDecorator)
.add('App Error Boundary', () => {
  return <AppErrorBoundaryTest/>
})
;

const AppErrorBoundaryTest = () => {
  
  const [showErroneousComponent, setErroneousComponent] = useState(false);

  const throwError=()=>{
    setErroneousComponent(true);
  }

  const AnErrorComponent=()=>{
    throw new Error("A test error!");
  }
  
  return (
    <AppErrorBoundary>
      <View style={{padding: 2}}>
        <Button onPress={throwError} title="Throw Error" />
        {showErroneousComponent && <AnErrorComponent/> }
      </View>
    </AppErrorBoundary>
  );
}