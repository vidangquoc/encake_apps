import React from "react"
import {AppRoot} from './ui/layouts/app-root';
import {Router, Route, Switch} from './ui/router';
import {RegisterScreenHoc} from './ui/screens/register/register-screen-hoc';
import {LoginScreenHoc} from './ui/screens/login/login.screen.hoc';
import {RecoverPasswordScreenHoc} from './ui/screens/recover-password/recover-password.hoc';

const App = () => {

  return (
    <Router basename='app'>
      <AppRoot>
        <Switch>
          <Route path="/recover-password" component={RecoverPasswordScreenHoc} />
          <Route path="/register" component={RegisterScreenHoc} />
          <Route path="/login" component={LoginScreenHoc} />
        </Switch>
      </AppRoot>
    </Router>
  )

}

export {App};