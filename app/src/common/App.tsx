import React from "react"
import {AppRoot} from './ui/layouts/app-root';
import {Router, Route, Switch} from './ui/router';
//import {Text} from 'react-native';
//import {RegisterScreen} from './ui/screens/register/register-screen';
import {RegisterScreenHoc} from './ui/screens/register/register-screen-hoc';
import {LoginScreenHoc} from './ui/screens/login/login.screen.hoc';

const App = () => {

  return (
    <Router basename='app'>
      <AppRoot>
        <Route path="/register" component={RegisterScreenHoc} />
        <Route path="/login" component={LoginScreenHoc} />
      </AppRoot>
    </Router>
  )

}

export {App};