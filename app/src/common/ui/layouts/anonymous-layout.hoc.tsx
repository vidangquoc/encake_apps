import React, {useEffect} from 'react';
import {observer} from 'mobx-react-lite';
import {AnonymousLayout} from './anonymous-layout';
import {authService} from '../../services/http/auth.service';
import {eventManager} from '../../services/event-manager';

const AnonymousLayoutHoc: React.FC = observer(({children}) => {

  useEffect(()=>{
    authService.requestAnonymousToken()
    .catch(error => {
      eventManager.emitGlobal('LOG_ERROR',{error});
    })
  }, []);

  return (
    <AnonymousLayout>
      {children}
    </AnonymousLayout>
  );
})

export {AnonymousLayoutHoc}