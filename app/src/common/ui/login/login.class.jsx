import '../../theme/login.css';

import React from 'react';
import {PropTypes} from 'prop-types';
import {AppForm} from '../';
import {IonGrid, IonRow, IonCol, IonItem, IonLabel, IonInput} from '@ionic/react';
import {AppContent, AppButton} from '../../ui';
import eventManager from '../../common/event-manager';

class Login extends React.Component{

  constructor(props){
    super(props);

    this.eventEmitterId = props.eventEmitterId || "login-ui";
    this.emailRef = React.createRef();
    this.passwordRef = React.createRef();

    eventManager.registerEmitter(this.eventEmitterId);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleInputChange = this.handleInputChange.bind(this);
    this.handleRegisterLinkClick = this.handleRegisterLinkClick.bind(this);
    this.handleForgotPasswordClick = this.handleForgotPasswordClick.bind(this);
  }

  componentWillUnmount(){
    eventManager.unRegisterEmitter(this.eventEmitterId);
  }

  handleSubmit(event){
    event.preventDefault();
    const values = {
      email: this.emailRef.current.value,
      password: this.passwordRef.current.value,
    }
    eventManager.emit(this.eventEmitterId, 'submit', values)
  }

  handleInputChange(event){
    const inputName = event.target.name;
    const inputValue = event.target.value;
    eventManager.emit(this.eventEmitterId, 'input-change', {inputName, inputValue});
  }

  handleRegisterLinkClick(event){
    event.preventDefault();
    eventManager.emit(this.eventEmitterId, 'register-link-click');
  }

  handleForgotPasswordClick(event){
    event.preventDefault();
    const email = this.emailRef.current.value;
    eventManager.emit(this.eventEmitterId, 'forgot-password-link-click', {email});
  }

  render(){

    return (

    <AppContent>
      <AppForm onSubmit={this.handleSubmit} noValidate>
          <IonGrid>
            <IonRow color="primary" className="ion-justify-content-center ion-padding">
              <IonCol size-md="6" size-lg="5" size-xs="12">
                  <IonItem>
                    <IonLabel position="floating">Email</IonLabel>
                    <IonInput ref={this.emailRef} onIonChange={this.handleInputChange} defaultValue={this.props.initialEmail} name="email" type="email"></IonInput>
                  </IonItem>
                  <IonItem>
                    <IonLabel position="floating">Mật khẩu</IonLabel>
                    <IonInput ref={this.passwordRef} onIonChange={this.handleInputChange} name="password" type="password"></IonInput>
                  </IonItem>
                  {this.props.errorMessage &&
                    <IonRow className='ion-padding-start ion-padding-top'>
                      <div  className="error-message" >{this.props.errorMessage}</div>
                    </IonRow>
                  }

                <IonRow className="ion-padding-top" align-items-center="center">
                  <AppButton showSpinner={this.props.isLogging} type="submit" size="large" >
                    Đăng Nhập
                  </AppButton> &nbsp;&nbsp;
                  <a href="/login" onClick={this.handleForgotPasswordClick}>Quên mật khẩu?</a>
                </IonRow>
                <IonRow className="ion-padding-top">
                  <a href="/register" onClick={this.handleRegisterLinkClick} >Đăng kí tài khoản</a>
                </IonRow>
              </IonCol>
            </IonRow>
          </IonGrid>
      </AppForm>
    </AppContent>
    );
  }
}

Login.propTypes = {
  initialEmail: PropTypes.string.isRequired,
  isLogging: PropTypes.bool.isRequired,
  errorMessage: PropTypes.string.isRequired,
}

export default Login;
export {Login}