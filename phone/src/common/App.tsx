import React from "react"
/*
import {AppRoot} from './ui/layouts/app-root';
import {Router, Switch} from './ui/router';
import {Redirect} from "react-router";
import {AnonymousRoute} from './ui/layouts/anonymous-route';
import {LoggedRoute} from './ui/layouts/logged-route';
import {RegisterScreenHoc} from './ui/screens/register/register.screen.hoc';
import {LoginScreenHoc} from './ui/screens/login/login.screen.hoc';
import {RecoverPasswordScreenHoc} from './ui/screens/recover-password/recover-password.screen.hoc';
import {AddPointScreenHoc} from './ui/screens/add-point/add-point.screen.hoc';
import {EditPointScreenHoc} from './ui/screens/edit-point/edit-point.screen.hoc';
import {PointListScreenHoc} from './ui/screens/point-list/point-list.screen.hoc';
import {ReviewScreenHoc} from './ui/screens/review/review.screen.hoc';
*/
import {Text} from 'react-native';

const App = () => {

  return <Text> THE ENV: {process.env['REACT_APP_ENV']} </Text> 

  /*
  return (
    <Router basename='app'>
      <AppRoot>
        <Text> ENV: {process.env.REACT_APP_ENV} </Text>
        <Switch>
          <AnonymousRoute path="/recover-password" component={RecoverPasswordScreenHoc} />
          <AnonymousRoute path="/register" component={RegisterScreenHoc} />
          <AnonymousRoute path="/login" component={LoginScreenHoc} />
          <LoggedRoute path="/review" component = {ReviewScreenHoc} />
          <LoggedRoute path="/point-list" component = {PointListScreenHoc} />
          <LoggedRoute path="/add-point" component = {AddPointScreenHoc} />
          <LoggedRoute path="/edit-point/:pointId" component = {EditPointScreenHoc} />
          <Redirect from="/" to="/review" />
        </Switch>
      </AppRoot>
    </Router>
  )
  */

}

export {App};