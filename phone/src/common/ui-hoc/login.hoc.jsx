import React, {useState} from 'react';
import {useLocation} from 'react-router';
import {authService} from '../services/';
import {Login} from '../../ui/';
import {eventManager} from '../../common/';

export default function LoginHoc(props){

  const locationState = useLocation().state;
  const [state, setState] = useState({
    initialEmail: (locationState ? locationState.initialEmail || '' : '') || '',
    errorMessage: '',
    isLogging: false,
  });

  const handleSubmit = (credentials)=>{

    setState({...state, isLogging: true});

    authService.logIn(credentials).then(() => {
      setState({...state, isLogging: false});
      props.history.push('/');
    }).catch(error => {
      if (error.status === 422) {
        setState({...state,
          isLogging: false,
          errorMessage: error.data.message,
        });
      }else{
        setState({...state, isLogging: false})
        eventManager.emitGlobal('HANDLE_AJAX_ERROR', {error});
      }
    })
  }

  const handleInputChange = () => {
    setState({...state, errorMessage: ''});
  }

  const handleRegisterButtonClick = ()=> {
    props.history.push('/register');
  }

  const handleForgotPasswordButtonClick = ({email})=> {
    props.history.push('/recover-password', {initialEmail: email});
  }

  let passedProps = {
    isLogging: state.isLogging,
    errorMessage: state.errorMessage,
    initialEmail: state.initialEmail,
    onSubmit: handleSubmit,
    onInputChange: handleInputChange,
    onRegisterButtonClick: handleRegisterButtonClick,
    onForgotPasswordButtonClick: handleForgotPasswordButtonClick,
  }

  return <Login {...passedProps} />
}

export{LoginHoc}