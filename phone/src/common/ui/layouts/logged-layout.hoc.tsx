import React, {useState, useEffect, useCallback} from 'react';
import {useHistory} from 'react-router';
import {authService} from '../../services/http/auth.service';
import {LoggedLayout} from '../../ui/layouts/logged-layout';
import {eventManager} from '../../services/event-manager';

const LoggedLayoutHoc: React.FC = ({children}) =>{
  
  const history = useHistory();
  const [state, setState] = useState({
    isLoggingOut: false,
    isAuthenticationChecked: false,
  });

  const redirectToLogin = useCallback(() => {
    history.push('/login');
  },[history])


  useEffect(()=>{

    const checkIfUserLoggedIn = async () => {
      try{
        const user = await authService.findCurrentUser();
        if(user === null){
          redirectToLogin();
        }else{
          setState((s) => { return {...s,
            isAuthenticationChecked: true,
          }});
        }
      }catch(error){
        if(error.status === 401){
          redirectToLogin();
        }else{
          eventManager.emitGlobal('HANDLE_ERROR', {error, showErrorBox: true});
        }
      }
    }
  
    checkIfUserLoggedIn();
  }, [redirectToLogin]);

  const logOut = () => {
    authService.logOut();
    redirectToLogin();
  }

  const goTo = (path: string) => {
    history.push(path);
  }

  return (
    <LoggedLayout 
      isLoggingOut={state.isLoggingOut} 
      isAuthenticationChecked={state.isAuthenticationChecked}
      onLogout = {logOut}
      onIconPress = {goTo}
    >
      {children}
    </LoggedLayout>
  )
}

export {LoggedLayoutHoc}