import React, {useEffect, useState, useCallback} from 'react';
//import {useParams, useHistory} from 'react-router';
import {userHttpService} from '../';
import {Profile} from '../../ui';
import {eventManager} from '../../common/';

function ProfileHoc(props){
  
  const [state, setState] = useState({
    isReady: false,
    user: {},
    isUpdating: false,
    errorMessages: {},
  });

  useEffect(() => {
    userHttpService.getUserProfile().then( (user)=> {
      console.log(user)
      setState((s) => { return {...s,
          isReady: true,
          user: user,
      }})
    })
  }, []);
    
  const handleSubmit = useCallback( (user) => {

    setState((s) => { return {...s,
      isUpdating: true,
    }});

    userHttpService.updateUserProfile(user).then( (responseMessage) => {
      setState((s) => { return {...s,
        isUpdating: false,
      }});
      eventManager.emitGlobal('SHOW_TOAST',{message: responseMessage, color: 'success'})
    }).catch( error => {
      if (error.status === 422) {
        setState((s) => {return {...s,
          isUpdating: false,
          errorMessages: error.errorMessages,
        }});
      }else{
        setState((s) => { return {...s,
          isUpdating: false,
        }});
        eventManager.emitGlobal('HANDLE_AJAX_ERROR',{error})
      }  
    });

  }, [])

  const resetErrorMessage = useCallback( ({inputName}) =>{
    setState((s) => {return {...s,
      errorMessages: {...s.errorMessages, [inputName]: ''}
    }})
  }, [])

  let passedProps = {
    isReady: state.isReady,
    user: state.user,
    isUpdating: state.isUpdating,
    errorMessages: state.errorMessages,
    onSubmit: handleSubmit,
    onInputChange: resetErrorMessage,
  }

  return <Profile {...passedProps} />
}

export {ProfileHoc};