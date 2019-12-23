import React, {useState, useEffect, useCallback} from 'react';
import {useHistory} from 'react-router';
import {authService} from '../';
import {LoggedLayout} from '../../ui';

function LoggedLayoutHoc(props){
  
  const history = useHistory();
  const [state, setState] = useState({
    isChecking: true,
    isLoggingOut: false,
  });

  const redirectToLogin = useCallback(() => {
    history.push('/login');
  }, [history]);

  useEffect(()=>{

    function checkIfUserLoggedIn() {
      
      authService.findCurrentUser().then(user => {
        if(user === null){
          redirectToLogin();
        }else{
          setState((s) => { return {...s,
            isChecking: false,
          }});
        }
      }).catch(error => {
        if(error.status === 401){
          redirectToLogin();
        }else{
          throw error;
        }
      })
    }
  
    checkIfUserLoggedIn();
  }, [redirectToLogin]);

  
  function logOut(){
    setState((s) => { return {...s,
      isLoggingOut: true,
    }});
    authService.logOut().then( ()=>{
      redirectToLogin();
    });
  }

  return <LoggedLayout {...props} isChecking={state.isChecking} isLoggingOut={state.isLoggingOut} onLogOut={logOut} />
}

export {LoggedLayoutHoc}