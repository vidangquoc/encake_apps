import React, {useEffect, useCallback, useContext} from 'react';
import {useHistory} from 'react-router';
import {SafeAreaView} from 'react-native';
import {observer} from 'mobx-react-lite';
import {appRootController} from '../../controllers/';
import {Toast} from './toast';

export const AppRoot: React.FC = observer( ({children}) => {
  
  const ctl = useContext(appRootController)

  const handleRouteChange = useCallback(()=>{
    ctl.closeToast();
  }, [ctl]);

  const history = useHistory();
  useEffect(() => {
    history.listen(handleRouteChange)
  }, [history, handleRouteChange]);

  return (
    <SafeAreaView style={{flex: 1}}>
      <Toast 
        isOpen={ctl.isToastOpen}
        message={ctl.toastMessage}
        onClose={ctl.closeToast}
        duration={ctl.toastDuration}
        color = {ctl.toastColor}
      />
        {children}
    </SafeAreaView>
  );
})
