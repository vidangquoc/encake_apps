import React, {useEffect, useState, useCallback} from 'react';
import {useHistory} from 'react-router';
import {SafeAreaView, StyleSheet} from 'react-native';
import {localStorage} from '../../services/local-storage';
import {eventManager} from '../../services/event-manager';
import {logService as logger} from '../../services/log.service';
import {Toast} from './toast';
import {Colors} from '../styles/colors';
import {View} from 'react-native';
import { TextError } from '../common/app-texts';
import {ButtonNormal} from '../common/app-buttons';
import {serverLoggerService as serverLogger} from '../../services/http/server-logger.service';


export const AppRoot: React.FC = ({children}) => {

  logger.log("RENDER: The AppRoot");

  const [state, setState] = useState({
    isSyncStorageReady: false,
    isToastOpen: false,
    toastMessage: '',
    toastDuration: 0,
    toastColor: Colors.primary,
    showErrorBox: false,
    errorMessage: '',
  });

  const safeSetState = useCallback( (newStates: any) => {
    setState( (s) => { 
      return {...s, ...newStates} 
    });
  }, []);

  const openToast = useCallback( ({message = '', duration = 3000, color = Colors.success}) => {
    safeSetState({
      toastMessage: message,
      isToastOpen: true,
      toastDuration: duration,
      toastColor: color, 
    });
  }, [safeSetState]);

  const closeToast = useCallback( () => {
    safeSetState({
      isToastOpen: false,
      toastMessage: ''
    });
  }, [safeSetState])

  const displayErrorBox = useCallback(({message = ''}) => {
    safeSetState({
      errorMessage: message,
      showErrorBox: true,
    })
  }, [safeSetState]);

  const logError = useCallback( ({error, info = {}}) => {
    serverLogger.log({error: {name: error.name, message: error.message}, info}, 'Javascript-Error');
  }, []);

  const handleError = useCallback( ({error, toastDuration = 3000, showErrorBox = false}) => {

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

    if(showErrorBox){
      displayErrorBox({message});
    }else{
      openToast({message, duration: toastDuration, color: Colors.danger});
    }

  }, [openToast, logError, displayErrorBox]);

  const history = useHistory();
  useEffect(() => {
    history.listen(closeToast);
  }, [history, closeToast]);

  //Initialize local storage
  useEffect(() => {
    localStorage.init().then((data) => {
      safeSetState({isSyncStorageReady: true});
    }).catch(e => {
      logError(e);
    })
  }, [safeSetState, logError]);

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
  }, [openToast, handleError, logError, history]);

  if(!state.isSyncStorageReady) return null;

  return (
    <SafeAreaView style={{flex: 1}}>
      {!!state.showErrorBox && 
        <View style={style.errorBox} >
            <View style={style.errorText}>
              <TextError>{state.errorMessage}</TextError>
            </View>
            <View>
              <ButtonNormal onPress={() => {history.go(0)}} title='Tải Lại' buttonStyle={style.reloadButton} />
            </View>
        </View>
      }
      {!state.showErrorBox &&
        children    
      }
      <Toast 
        isOpen={state.isToastOpen}
        message={state.toastMessage}
        onClose={closeToast}
        duration={state.toastDuration}
        color = {state.toastColor}
      />
    </SafeAreaView>
  );
}

const style = StyleSheet.create({
  errorBox: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center'
  },
  reloadButton: {
    width: 100
  },
  errorText: {
    paddingBottom: 10,
  }
})
