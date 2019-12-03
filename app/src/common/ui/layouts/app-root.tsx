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

  const goTo = (path, pushState = {}) => {
    history.push(path, pushState);
  }

  const history = useHistory();
  useEffect(() => {
    history.listen(ctl.closeToast);
  });

  useEffect(()=>{
    eventManager.bindGlobal('RELOAD', () => { history.go(0) });
    eventManager.bindGlobal('GO_TO', ({path, state = {}}) => {
      history.push(path, state);
    });

    return () => {
      eventManager.unbindGlobal('RELOAD');
      eventManager.unbindGlobal('GO_TO');
    }
  }, [history]);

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
