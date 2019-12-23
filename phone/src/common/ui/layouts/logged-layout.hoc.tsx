import React, {useState, useEffect, useCallback} from 'react';
import {useHistory} from 'react-router';
import {authService} from '../../services/http/auth.service';
import {LoggedLayout} from '../../ui/layouts/logged-layout';

const LoggedLayoutHoc: React.FC = ({children}) =>{
  
  const history = useHistory();
  const [state, setState] = useState({
    isLoggingOut: false,
    isAuthenticating: false,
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
            isLoggedIn: true,
          }});
        }
      }catch(error){
        if(error.status === 401){
          redirectToLogin();
        }else{
          throw error;
        }
      }
    }
  
    checkIfUserLoggedIn();
  }, [history, redirectToLogin]);

  function logOut(){
    authService.logOut();
    redirectToLogin();
  }

  function goTo(path: string){
    history.push(path);
  }

  return (
    <LoggedLayout 
      isLoggingOut={state.isLoggingOut} 
      isAuthenticating={state.isAuthenticating}
      onLogout = {logOut}
      onIconPress = {goTo}
    >
      {children}
    </LoggedLayout>
  )
}

export {LoggedLayoutHoc}