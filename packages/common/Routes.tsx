import React from 'react';
import { WorkoutHistory } from './modules/WorkoutHistory';
import { CurrentWorkout } from './modules/CurrentWorkout';
import { Router, Switch, Route } from './Router';
import { Redirect } from 'react-router';

export const Routes =() => {
  return (
    <Router>
      <Switch>
        <Route exact path='/workout-history' component={WorkoutHistory} />
        <Route exact path='/current-workout' component={CurrentWorkout} />
        <Redirect exact path='/' to='/workout-history' />
      </Switch>
    </Router>
  );
}