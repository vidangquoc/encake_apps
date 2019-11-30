import React from "react"
import {AppRoot} from './ui/layouts/app-root';
import {Router, Route} from './ui/router';
import {Text} from 'react-native';
import {RegisterScreen} from './ui/screens/register/register-screen';
import {RegisterScreenHoc} from './ui/screens/register/register-screen-hoc';

const App = () => {

  return (
    <Router>
      <AppRoot>
        <Text>Hello</Text>
      </AppRoot>
    </Router>
  );
  
  /*
  return (
    <Router>
      <AppRoot>
        <Route path="/" component={RegisterScreenHoc} />
      </AppRoot>
    </Router>
  )
  */

  }

export {App};