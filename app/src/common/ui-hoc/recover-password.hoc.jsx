import React, {useState} from 'react';
import {useHistory} from 'react-router';
import {userHttpService} from '../';
import {RecoverPassword} from '../../ui/';
import {eventManager} from '../../common/';

function RecoverPasswordHoc(props){

  const location_state = props.history.location.state;
  const [state, setState] = useState({
    initialEmail: (location_state ? location_state.initialEmail : '') || '',
    isRecovering: false,
    isPasswordSent: false,
    errorMessage: '',
    recoveredEmail: '',
  })

  function handleSubmit({email}){

    setState({...state, isRecovering: true});

    userHttpService.recoverPassword(email).then( ()=> {
      setState({...state, isPasswordSent: true, recoveredEmail: email});
    }).catch( error => {
        if (error.errorMessage) {        
          setState({...state,
            isRecovering: false,
            errorMessage: error.errorMessage,
          });
        }else{
          setState({...state, 
            isRecovering: false
          });
          eventManager.emitGlobal('HANDLE_AJAX_ERROR', {error});
        }  
    });
  }

  function handleInputChange(){
    setState({...state, errorMessage: ''});
  }

  const history = useHistory();
  function handleLoginButtonClick({recoveredEmail}){
    history.push('/login', {initialEmail: recoveredEmail});
  }

 //function goBack(){
 //  this.props.history.goBack();
 //}

  let passedProps = {
    isRecovering: state.isRecovering,
    initialEmail: state.initialEmail,
    isPasswordSent: state.isPasswordSent,
    recoveredEmail: state.recoveredEmail,
    errorMessage: state.errorMessage,
    onSubmit: handleSubmit,
    onInputChange: handleInputChange,
    onLoginButtonClick: handleLoginButtonClick,
  }

  return <RecoverPassword {...passedProps} />
}

export default RecoverPasswordHoc;
export {RecoverPasswordHoc};