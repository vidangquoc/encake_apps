import React, {forwardRef, useState, useEffect} from 'react';
import { PropTypes } from 'prop-types';
import {AppLoader} from '..';
import {IonRow, IonGrid, IonContent, IonItem, IonLabel, IonCol, IonRadioGroup, IonListHeader, IonRadio} from '@ionic/react';
import {AppCol, AppForm, AppButton, AppInput} from '..';
import {functionCaller} from '../../common';

function Profile(props){

  const [user, setUser] = useState({})
  const call = functionCaller.setCallerName('add-point-ui');

  useEffect(()=>{
    setUser(props.user);
  }, [props.user])

  function handleSubmit(event){
    event.preventDefault();
    call('submit', props.onSubmit, user);
  }

  function handleInputChange(event){
    const inputName = event.target.name;
    const inputValue = event.target.value;
    user[inputName] = inputValue;
    call('input-change', props.onInputChange, {inputName, inputValue})
  }

  if( !props.isReady ){
    return <AppLoader />;
  }

  const errors = props.errorMessages;

  return (
  <IonContent id='profile-page'>
    <IonGrid>
      <IonRow color="primary" className="ion-justify-content-center">
        <AppCol>
          <AppForm onSubmit={handleSubmit} noValidate>
            
            <IonRow>
              <IonCol size-md="4">
                <InputField name="lastName" onIonChange={handleInputChange} defaultValue={user.lastName} label="Họ" errorMessage={errors.lastName} isRequired={true} />
              </IonCol>
              <IonCol size-md="4">
                <InputField name="middleName" onIonChange={handleInputChange} defaultValue={user.middleName} label="Tên Lót" />
              </IonCol>
              <IonCol size-md="4">
                <InputField name="firstName" onIonChange={handleInputChange} defaultValue={user.firstName} label="Tên" errorMessage={errors.firstName} isRequired={true} />
              </IonCol>
            </IonRow>

            <InputField name="email" defaultValue={user.email} label="Email" readonly={true} type='email' />
            <InputField name="password" onIonChange={handleInputChange} defaultValue={user.password} label="Mật Khẩu" type='password' errorMessage={errors.password} />
            <InputField name="passwordConfirmation" onIonChange={handleInputChange} defaultValue={user.passwordConfirmation} label="Nhập Lại Mật Khẩu" type='password' errorMessage={errors.passwordConfirmation} />

            <IonRadioGroup name='gender' onIonChange={handleInputChange}>
              <IonListHeader>
                Giới Tính
              </IonListHeader>
              <IonRow>
                <IonCol>
                  <IonItem lines='none'>
                    <IonLabel>Nữ</IonLabel>
                    <IonRadio slot="start" value="female" checked={user.gender === 'female'} />
                  </IonItem>
                </IonCol>
                <IonCol>
                  <IonItem lines='none'>
                    <IonLabel>Nam</IonLabel>
                    <IonRadio slot="start" value="male" checked={user.gender === 'male'} />
                  </IonItem>
                </IonCol>
              </IonRow>
            </IonRadioGroup>
            {errors.gender &&
              <div className="error-message ion-padding-start" >{errors.gender}</div>
            }
            <div className="ion-padding-top">
              <AppButton showProgress={props.isUpdating} size="large" type="submit" >Cập Nhật</AppButton>
            </div>
            
          </AppForm>          
        </AppCol>
      </IonRow>
    </IonGrid>
  </IonContent>
  );
}

const InputField = forwardRef((props, ref) => {
  const {label, isRequired, onIonChange, name, defaultValue, errorMessage, ...others} = props;
  return (
    <div>
      <IonItem>
        <IonLabel position="floating">{label}{isRequired && <span className='required-asterisk'> *</span>}</IonLabel>
        <AppInput ref={ref} onIonChange={onIonChange} name={name} defaultValue={defaultValue} {...others} ></AppInput>
      </IonItem>
      {errorMessage &&
        <div className="error-message ion-padding-start" >{errorMessage}</div>
      }
    </div>
  );
});

Profile.propTypes = {
  isReady: PropTypes.bool.isRequired,
  user: PropTypes.object.isRequired,
  isUpdating: PropTypes.bool.isRequired,
  errorMessages: PropTypes.object.isRequired,
  onSubmit: PropTypes.func.isRequired,
  onInputChange: PropTypes.func.isRequired,
}

export {Profile};