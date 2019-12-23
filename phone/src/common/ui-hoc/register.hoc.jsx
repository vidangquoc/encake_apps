import React, {useState} from 'react';
import {userHttpService} from '../';
import {Register} from '../../ui/';
import {eventManager} from '../../common';

function RegisterHoc(props){

  const [state, setState] = useState({
    isRegistering:false,
    isRegisteredSuccessfully: false,
    registeredEmail: '',
    errorMessages: {}
  });
  
  const handleSubmit = (userData) => {
    
    setState((s) => { return {...s, 
      isRegistering: true, 
      errorMessages: {}}
    });
    
    userHttpService.createUser(userData).then( ()=> {
      setState((s) => { return {...s, 
          isRegistering:false, 
          isRegisteredSuccessfully: true, 
          registeredEmail: userData.email
        }
      })
    }).catch( error => {
      if (error.status === 422) {
        setState((s) => { return {...s, 
          isRegistering:false, 
          errorMessages: error.errorMessages
        }});
      }else{
        setState((s) => {return {...s, 
          isRegistering:false,
          errorMessages: {},
        }});
        eventManager.emitGlobal('HANDLE_AJAX_ERROR',{error});
      } 
    });
  }

  const resetErrorMessage = ({inputName}) => {
    setState((s) => { return {...s, 
      errorMessages: {...s.errorMessages, [inputName]: null} 
    }})
  }

  const toLoginForm = ({registeredEmail}) => {
    props.history.push('/login', {initialEmail: registeredEmail});
  }

  //const goBack = () => {
  //  props.history.goBack();
  //}
    
  const passedProps = {
    errorMessages: state.errorMessages,
    isRegistering: state.isRegistering,
    isRegisteredSuccessfully: state.isRegisteredSuccessfully,
    registeredEmail: state.registeredEmail,
    onSubmit: handleSubmit,
    onInputChange: resetErrorMessage,
    onLoginButtonClick: toLoginForm,
  }

  return <Register {...passedProps} />
}

export default RegisterHoc;
export {RegisterHoc};