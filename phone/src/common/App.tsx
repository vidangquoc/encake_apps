import React, {useState, useEffect} from "react";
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
import {FriendListScreenHoc} from './ui/screens/friend-list/friend-list.screen.hoc';
import {ProfileScreenHoc} from './ui/screens/profile/profile.screen.hoc';

const App = () => {

  return (
    <Router basename='app'>
      <AppRoot>
        <Switch>
          <AnonymousRoute path="/register" component={RegisterScreenHoc} />
          <AnonymousRoute path="/login" component={LoginScreenHoc} />
          <AnonymousRoute path="/recover-password" component={RecoverPasswordScreenHoc} />
          <LoggedRoute path="/point-list" component = {PointListScreenHoc} />
          <LoggedRoute path="/add-point" component = {AddPointScreenHoc} />
          <LoggedRoute path="/edit-point/:pointId" component = {EditPointScreenHoc} />
          <LoggedRoute path="/review" component = {ReviewScreenHoc} />
          <LoggedRoute path="/friends" component = {FriendListScreenHoc} />
          <LoggedRoute path="/profile" component = {ProfileScreenHoc} />
          <Redirect from="/" to="/profile" />
        </Switch>
      </AppRoot>
    </Router>
  );

}

export {App};