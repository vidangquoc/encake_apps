import React, {useEffect, useContext} from 'react';
import {useHistory} from 'react-router';
import {SafeAreaView, Text} from 'react-native';
import {observer} from 'mobx-react-lite';
import {appRootController} from '../../controllers/app-root.ctl';
import {eventManager} from '../../services/event-manager';
import {logService as logger} from '../../services/log.service';
import {Toast} from './toast';

export const AppRoot: React.FC = observer( ({children}) => {

  logger.log("RENDER: AppRoot");

  const ctl = useContext(appRootController);

  const history = useHistory();
  useEffect(() => {
    history.listen(ctl.closeToast);
  });

  useEffect(()=>{
    
    eventManager.bindGlobal('OPEN_TOAST', ctl.openToast);
    eventManager.bindGlobal('HANDLE_AJAX_ERROR', ctl.handleAjaxError);
    eventManager.bindGlobal('LOG_ERROR', ctl.logError);
    eventManager.bindGlobal('RELOAD', () => { history.go(0) });
    eventManager.bindGlobal('GO_TO', ({path, state = {}}) => {
      history.push(path, state);
    });

    return () => {
      eventManager.unbindGlobal('OPEN_TOAST');
      eventManager.unbindGlobal('HANDLE_AJAX_ERROR');
      eventManager.unbindGlobal('LOG_ERROR');
      eventManager.unbindGlobal('RELOAD');
      eventManager.unbindGlobal('GO_TO');
    }
  }, [ctl, history]);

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
