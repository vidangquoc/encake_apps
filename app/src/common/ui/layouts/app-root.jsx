import React, {useEffect, useState, useCallback} from 'react';
import {useHistory, useLocation, Router} from 'react-router';
import {IonApp, IonToast} from '@ionic/react';
import {eventManager} from '../../common/';

function AppRoot(props){
  
  const initialState = {
    showToast: false,
    toastMessage: '',
    toastDuration: 0,
    toastColor: 'primary',
  };

  const [state, setState] = useState(initialState);

  const hideToast = useCallback(() => {
    setState( (s) => { return {...s,
      showToast: false,
      toastMessage: '',
    }});
  }, [])

  const showToast =useCallback( ({message, duration, color}) => {
    duration = (duration === 0 ? 0 : (duration || 5000));
    setState({ 
      showToast: true, 
      toastMessage:  message, 
      toastDuration: duration,
      toastColor: color,
    })
  }, [])

  const handleAjaxError = useCallback( ({error, duration}) => {
    
    duration = (duration === 0 ? 0 : (parseInt(duration) || 5000));
    let message = '';
    
    if(error.isNetworkError()){
      message = 'Lỗi kết nối mạng';
    }else if(error.isTimeout()){
      message = 'Không nối được với máy chủ';
    }else if(error.isUnauthorized()){
      message = error.data.message;
    }else{
      message = 'Lỗi máy chủ';
    }

    showToast({message, duration, color: 'danger'});

  }, [showToast])

  const logError = useCallback( ({error, info}) => {
    console.log(error);
    console.log(info);
  }, [])

  const handleRouteChange = useCallback((/*location, action*/)=>{
    hideToast();
  }, [hideToast]);

  const history = useHistory();
  const reload = useCallback( () => {
    history.go(0);
  }, [history])

  useEffect(() => {
    history.listen(handleRouteChange)
  }, [history, handleRouteChange]);

  useEffect(()=>{
    eventManager.bindGlobal('SHOW_TOAST', showToast);
    eventManager.bindGlobal('HANDLE_AJAX_ERROR', handleAjaxError);
    eventManager.bindGlobal('LOG_ERROR', logError);
    eventManager.bindGlobal('RELOAD', reload);

    return () => {
      eventManager.unbindGlobal('SHOW_TOAST');
      eventManager.unbindGlobal('HANDLE_AJAX_ERROR');
      eventManager.unbindGlobal('LOG_ERROR');
      eventManager.unbindGlobal('RELOAD');
    }
  }, [showToast, handleAjaxError, logError, reload]);

  return (
    <IonApp>
      <IonToast
        isOpen={state.showToast}
        onDidDismiss={hideToast}
        message={state.toastMessage}
        duration={state.toastDuration}
        position="top"
        closeButtonText="x"
        showCloseButton={true}
        color={state.toastColor}
      />
        {props.children}
    </IonApp>
  );
}

export default AppRoot;
export {AppRoot};