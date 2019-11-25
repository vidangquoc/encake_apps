import React from 'react';
import PropTypes from 'prop-types';
import {useHistory} from 'react-router';
import {IonHeader, IonToolbar, IonButtons, IonTabButton, IonIcon, IonLabel, IonPage} from '@ionic/react';
import {book, home, person, logOut} from 'ionicons/icons';
import {AppLoader} from '../';
import {AppErrorBoundary} from './app-error-boundary';

function LoggedHeader(props){

  const history = useHistory();
  function goTo(path){
    if(history) history.push(path);
  }

  return(
  <IonHeader>
    <IonToolbar>
      
      <IonButtons slot="start">
        <IonTabButton onClick={() => {goTo('/')}}>
          <IonIcon icon={home} />
        </IonTabButton>
        <IonTabButton onClick={() => {goTo('/point-list')}} >
          <IonIcon icon={book}/>
          <IonLabel>Sổ Từ</IonLabel>
        </IonTabButton>
        {
        /* 
        <IonButton onClick={() => {goTo('/login')}} >
          <IonIcon slot="start" icon={contact}/>
          <IonLabel>Bạn Bè</IonLabel>
        </IonButton>
        */}
        <IonTabButton onClick={() => {goTo('/profile')}} >
          <IonIcon icon={person}/>
          <IonLabel>Hồ Sơ</IonLabel>
        </IonTabButton>
      </IonButtons>
      
      <IonButtons slot='end'>
        <IonTabButton onClick={props.onLogOut} >
          <IonIcon icon={logOut}/>
          <IonLabel>Đăng Xuất</IonLabel>
        </IonTabButton>
      </IonButtons>

    </IonToolbar>
  </IonHeader>
  )
}

function LoggedLayout(props){
  
  if(props.isLoggingOut || props.isChecking){
    return <IonPage><AppLoader/></IonPage>
  }

  return (
    <IonPage>
      <LoggedHeader onLogOut={props.onLogOut} />
      <AppErrorBoundary>
        {props.children}
      </AppErrorBoundary>
    </IonPage>
  );

}

LoggedLayout.propTypes = {
  isChecking: PropTypes.bool.isRequired,
  onLogOut: PropTypes.func.isRequired,
  isLoggingOut: PropTypes.bool.isRequired,
}

export {LoggedLayout}