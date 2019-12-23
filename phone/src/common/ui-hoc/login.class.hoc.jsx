import React from 'react';
import {authService} from '../services/';
import {Login} from '../../ui/';
import eventManager from '../../common/event-manager';

export default class LoginHocClass extends React.Component {
  
  constructor(props){
    
    super(props);

    this.eventEmitterId = "login-ui";
    this.eventListenerId = "login-hoc";
    
    let location_state = this.props.history.location.state;
    this.state = {
      initialEmail: (location_state ? location_state.email : '') || '',
      errorMessage: '',
      isLogging: false,
    };
  }

  componentWillMount(){

    console.log("Will Mount");

    eventManager.registerListener(this.eventListenerId);
    this.bind('submit',(data) => {this.handleSubmit(data)});
    this.bind('input-change',() => { this.handleInputChange()});
    this.bind('register-link-click',() => { this.handleRegisterLinkClick()});
    this.bind('forgot-password-link-click',(data) => {this.handleForgotPasswordLinkClick(data);})
  }

  bind(eventName, callback){
    eventManager.bind(this.eventEmitterId, eventName).by(this.eventListenerId).with(callback);
  }

  componentWillUnmount(){
    eventManager.unRegisterListener(this.eventListenerId);
    eventManager.unbind(this.eventEmitterId).by(this.eventListenerId);
  }

  handleSubmit(credentials){

    this.setState({isLogging: true, errorMessage: ''})

    authService.logIn(credentials).then( () => {
      this.setState({isLogging: false});
      this.props.history.push('/');
    }).catch(error => {
      if (error.status === 422) {
        this.setState({
          isLogging: false,
          errorMessage: error.data.message,
        });
      }else{
        this.setState({
          isLogging: false,
        })
        eventManager.emitGlobal('HANDLE_AJAX_ERROR', {error});
      }
    })
  }

  handleInputChange(){
    if(this.state.errorMessage !== ""){
      this.setState({errorMessage: ''});
    }
  }

  handleRegisterLinkClick(){
    this.props.history.push('/register');
  }

  handleForgotPasswordLinkClick(email){
    this.props.history.push('/recover-password', {email: email});
  }

  render(){

    console.log('Login Render');
    
    let passedProps = {
      eventEmitterId: this.eventEmitterId,
      isLogging: this.state.isLogging,
      errorMessage: this.state.errorMessage,
      initialEmail: this.state.initialEmail,
    }
  
    return <Login {...passedProps} />
  }
}