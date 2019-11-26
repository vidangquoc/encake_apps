import React, {useEffect, useCallback, useContext} from 'react';
import {useHistory, useLocation, Router} from 'react-router';
import {SafeAreaView} from 'react-native';
import {observer} from 'mobx-react-lite';
import {AppRootStoreContext} from '../../stores/app-root.store';
import {Toast} from './toast';

export const AppRoot: React.FC = observer( ({children}) => {
  
  const store = useContext(AppRootStoreContext)

  const handleRouteChange = useCallback(()=>{
    store.closeToast();
  }, [store]);

  const history = useHistory();
  useEffect(() => {
    history.listen(handleRouteChange)
  }, [history, handleRouteChange]);

  return (
    <SafeAreaView style={{flex: 1}}>
      <Toast 
        isOpen={store.isToastOpen}
        message={store.toastMessage}
        onClose={store.closeToast}
        duration={store.toastDuration}
        color = {store.toastColor}
      />
        {children}
    </SafeAreaView>
  );
})
