import React from 'react';
import {Router} from '../../ui/router';
import {AppRoot} from '../../ui/layouts/app-root';
import {LoggedLayout} from '../../ui/layouts/logged-layout';
import {AnonymousLayout} from '../../ui/layouts/anonymous-layout';


function AppRootDecorator(story){
  return(
    <Router basename='app'>
      <AppRoot>
        {story()}
      </AppRoot>
    </Router>
  )
}

function AnonymousLayoutDecorator(story){
  return(
    <Router basename='app'>
      <AppRoot>
        <AnonymousLayout>
          {story()}
        </AnonymousLayout>
      </AppRoot>
    </Router>
  )
}

function LoggedLayoutDecorator(story){
  return(
    <Router basename='app'>
      <AppRoot>
        <LoggedLayout isAuthenticationChecked={true} isLoggingOut={false}>
          {story()}
        </LoggedLayout>
      </AppRoot>
    </Router>
  )
}

function ReviewPageDecorator(story){
  return(
    <Router basename='app'>
      <AppRoot>
        <LoggedLayout isAuthenticationChecked={true} isLoggingOut={false}>
          {story()}
        </LoggedLayout>
      </AppRoot>
    </Router>
  )
}

export {
  AppRootDecorator,
  AnonymousLayoutDecorator,
  LoggedLayoutDecorator,
  ReviewPageDecorator
}
