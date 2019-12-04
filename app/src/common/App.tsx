import React from "react"
import {AppRoot} from './ui/layouts/app-root';
import {Router, Switch} from './ui/router';
import {RegisterScreenHoc} from './ui/screens/register/register-screen-hoc';
import {LoginScreenHoc} from './ui/screens/login/login.screen.hoc';
import {RecoverPasswordScreenHoc} from './ui/screens/recover-password/recover-password.hoc';
import {AnonymousRoute} from './ui/layouts/anonymous-route';

const App = () => {

  return (
    <Router basename='app'>
      <AppRoot>
        <Switch>
          <AnonymousRoute path="/recover-password" component={RecoverPasswordScreenHoc} />
          <AnonymousRoute path="/register" component={RegisterScreenHoc} />
          <AnonymousRoute path="/login" component={LoginScreenHoc} />
        </Switch>
      </AppRoot>
    </Router>
  )

}

export {App};