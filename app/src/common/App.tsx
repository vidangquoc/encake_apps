import React from "react"
import {AppRoot} from './ui';
import {Router, Route} from './ui';
import {RegisterScreen, RegisterScreenHoc} from './ui';

const App = () => {
  
  return (
    <Router>
      <AppRoot>
        <Route path='/' component={RegisterScreenHoc} />
      </AppRoot>
    </Router>
  )
  }

export {App};