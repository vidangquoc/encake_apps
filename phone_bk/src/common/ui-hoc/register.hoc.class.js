import React, {useState} from 'react';
import {userHttpService} from '../';
import {Register} from '../../ui/';
import {useBind, eventManager} from '../../common/';

class RegisterHoc extends React.Component{
  constructor(props){
    super(props);

    this.eventListenerId = "register-hoc";
    this.eventEmitterId = "register-ui";

    this.state = {
      isRegistering:false,
      isRegisteredSuccessfully: false,
      registeredEmail: '',
      errorMessages: {}
    };

    this.handleSubmit = this.handleSubmit.bind(this);
    this.toLoginForm = this.toLoginForm.bind(this);
    this.resetErrorMessage = this.resetErrorMessage.bind(this);

    eventManager.registerListener(this.eventListenerId);
    this.bind('submit', this.handleSubmit);
    this.bind('input-change', this.resetErrorMessage);
    this.bind('login-button-click', this.toLoginForm);
  }

  bind(eventName, callback){
    eventManager.bind(this.eventEmitterId, eventName).by(this.eventListenerId).with(callback);
  }

  handleSubmit(userData){

    this.setState({isRegistering: true, errorMessages: {}});
    
    userHttpService.createUser(userData).then( ()=> {
      this.setState({
        isRegistering:false, 
        isRegisteredSuccessfully: true, 
        registeredEmail: userData.email
      })
    }).catch( error => {
        if (error.status === 422) {
          this.setState({
            isRegistering:false, 
            errorMessages: error.errorMessages
          });
        }else{
          this.setState({
            isRegistering:false,
            errorMessages: {},
          });
          eventManager.emitGlobal('HANDLE_AJAX_ERROR',{error});
        } 
    });
  }

  resetErrorMessage({inputName}){
    this.setState({
      errorMessages: {...this.state.errorMessages, [inputName]: null} 
    })
  }

  toLoginForm({registeredEmail}){
    this.props.history.push('/login', {initialEmail: registeredEmail});
  }

  //const goBack = () => {
  //  props.history.goBack();
  //}

  render(){
    const passedProps = {
      eventEmitterId: this.eventEmitterId,
      errorMessages: this.state.errorMessages,
      isRegistering: this.state.isRegistering,
      isRegisteredSuccessfully: this.state.isRegisteredSuccessfully,
      registeredEmail: this.state.registeredEmail,
    }
    return <Register {...passedProps} />
  }
}

export default RegisterHoc;