import React, {useEffect, useContext} from 'react';
import {useHistory} from 'react-router';
import {SafeAreaView, Text} from 'react-native';
import {observer} from 'mobx-react-lite';
import {appRootController} from '../../controllers/app-root.ctl';
import {eventManager} from '../../services/event-manager';
import {logService as logger} from '../../services/log.service';
import {Toast} from './toast';

export const AppRoot: React.FC = observer( ({children}) => {

  logger.log("Render App Root");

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

    return () => {
      eventManager.unbindGlobal('CLOSE_TOAST');
      eventManager.unbindGlobal('HANDLE_AJAX_ERROR');
      eventManager.unbindGlobal('LOG_ERROR');
      eventManager.unbindGlobal('RELOAD');
    }
  });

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
