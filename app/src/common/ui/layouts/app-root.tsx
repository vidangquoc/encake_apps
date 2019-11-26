import React, {useEffect, useCallback, useContext} from 'react';
import {useHistory} from 'react-router';
import {SafeAreaView} from 'react-native';
import {observer} from 'mobx-react-lite';
import {AppRootController} from '../../controllers/';
import {Toast} from './toast';

export const AppRoot: React.FC = observer( ({children}) => {
  
  const controller = useContext(AppRootController)

  const handleRouteChange = useCallback(()=>{
    controller.closeToast();
  }, [controller]);

  const history = useHistory();
  useEffect(() => {
    history.listen(handleRouteChange)
  }, [history, handleRouteChange]);

  return (
    <SafeAreaView style={{flex: 1}}>
      <Toast 
        isOpen={controller.isToastOpen}
        message={controller.toastMessage}
        onClose={controller.closeToast}
        duration={controller.toastDuration}
        color = {controller.toastColor}
      />
        {children}
    </SafeAreaView>
  );
})
