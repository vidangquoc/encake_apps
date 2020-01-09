import React, {useEffect, useContext, useState} from 'react';
import {useHistory} from 'react-router';
import {SafeAreaView} from 'react-native';
import {observer} from 'mobx-react-lite';
import {localStorage} from '../../services/local-storage';
import {appRootController} from './app-root.ctl';
import {eventManager} from '../../services/event-manager';
import {logService as logger} from '../../services/log.service';
import {Toast} from './toast';
import {Colors} from '../styles/colors';

export const AppRoot: React.FC = observer( ({children}) => {

  logger.log("RENDER: AppRoot");

  const [state, setState] = useState({
    isToastOpen: false,
    toastMessage: '',
    toastDuration: 0,
    toastColor: Colors.primary,
  })

  const openToast = ({message = '', duration = 3000, color = Colors.success}) => {
    this.toastMessage = message;
    this.isToastOpen = true;
    this.toastDuration = duration;
    this.toastColor = color;
  }

  const closeToast = () => {
    this.isToastOpen = false;
    this.toastMessage = '';
  }

  const handleError = ({error, duration = 3000}) => {
    
    let message = '';
    if(error.constructor.name === 'AjaxErrorResponse'){
      if(error.isNetworkError()){
        message = 'Lỗi kết nối mạng';
      }else if(error.isTimeout()){
        message = 'Không nối được với máy chủ';
      }else if(error.isUnauthorized()){
        message = error.data.message;
      }else{
        message = 'Lỗi máy chủ';
      }
    }else{
      message = 'Lỗi không xác định';
      logError({error})
    }
    this.openToast({message, duration, color: Colors.danger});

  }

  const logError = ({error, info = {}}) => {
    console.log(error);
    console.log(info);
  }

  const ctl = useContext(appRootController);

  const history = useHistory();
  useEffect(() => {
    history.listen(closeToast);
  });

  //Initialize local storage
  const [isSyncStorageReady, setIsSyncStorageReady] = useState(false);
  useEffect(() => {
    localStorage.init().then((data) => {
      setIsSyncStorageReady(true);
    }).catch(e => {
      logError(e);
    })
  }, [ctl]);

  useEffect(()=>{
    
    eventManager.bindGlobal('OPEN_TOAST', openToast);
    eventManager.bindGlobal('HANDLE_ERROR', handleError);
    eventManager.bindGlobal('LOG_ERROR', logError);
    eventManager.bindGlobal('RELOAD', () => { history.go(0) });
    eventManager.bindGlobal('GO_TO', ({path, state = {}}) => {
      history.push(path, state);
    });

    return () => {
      eventManager.unbindGlobal('OPEN_TOAST');
      eventManager.unbindGlobal('HANDLE_ERROR');
      eventManager.unbindGlobal('LOG_ERROR');
      eventManager.unbindGlobal('RELOAD');
      eventManager.unbindGlobal('GO_TO');
    }
  }, []);

  if(!isSyncStorageReady) return null;

  return (
    <SafeAreaView style={{flex: 1}}>
      {children}
      <Toast 
        isOpen={ctl.isToastOpen}
        message={ctl.toastMessage}
        onClose={ctl.closeToast}
        duration={ctl.toastDuration}
        color = {ctl.toastColor}
      />
    </SafeAreaView>
  );

})
