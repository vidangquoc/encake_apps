import React from 'react';
import {BrowserRouter} from 'react-router-dom';
import {IonContent, IonGrid, IonRow} from '@ionic/react';
import {AppRoot, LoggedLayout, AnonymousLayout, AppCol} from '../../ui/';

function AppDecorator(story){
  return(
    <BrowserRouter basename='app'>
      <AppRoot>
        {story()}
      </AppRoot>
    </BrowserRouter>
  )
}

function AnonymousLayoutDecorator(story){
  return(
    <BrowserRouter basename='app'>
      <AppRoot>
        <AnonymousLayout>
          <IonContent>
            {story()}
          </IonContent>
        </AnonymousLayout>
      </AppRoot>
    </BrowserRouter>
  )
}

function LoggedLayoutDecorator(story){
  return(
    <BrowserRouter basename='app'>
      <AppRoot>
        <LoggedLayout isLoggedIn={true}>
          <IonContent>
            {story()}
          </IonContent>
        </LoggedLayout>
      </AppRoot>
    </BrowserRouter>
  )
}

function AppColLoggedLayoutDecorator(story){
  return(
    <BrowserRouter basename='app'>
      <AppRoot>
        <LoggedLayout isLoggedIn={true}>
          <IonContent>
            <IonGrid>
              <IonRow className="ion-justify-content-center ion-padding">
                <AppCol>
                  {story()}
                </AppCol>
              </IonRow>
            </IonGrid>
          </IonContent>
        </LoggedLayout>
      </AppRoot>
    </BrowserRouter>
  )
}

function AppColAnonymousLayoutDecorator(story){
  return(
    <BrowserRouter basename='app'>
      <AppRoot>
        <AnonymousLayout>
          <IonContent>
            <IonGrid>
              <IonRow className="ion-justify-content-center ion-padding">
                <AppCol>
                  {story()}
                </AppCol>
              </IonRow>
            </IonGrid>
          </IonContent>
        </AnonymousLayout>
      </AppRoot>
    </BrowserRouter>
  )
}

function ReviewPageDecorator(story){
  return(
    <BrowserRouter basename='app'>
      <AppRoot>
        <LoggedLayout isLoggedIn={true}>
          <IonContent id='review-page'>
            {story()}
          </IonContent>
        </LoggedLayout>
      </AppRoot>
    </BrowserRouter>
  )
}

export {
  AppDecorator,
  AnonymousLayoutDecorator,
  LoggedLayoutDecorator,
  AppColLoggedLayoutDecorator,
  AppColAnonymousLayoutDecorator,
  ReviewPageDecorator
}
