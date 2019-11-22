import { createContext } from 'react';
import {RouterStore} from './RouterStore';
import {WorkoutStore} from './WorkoutStore';
import { WorkoutTimerStore } from './WorkoutTimerStore';

export class RootStore{
  routerStore: RouterStore;
  workoutStore: WorkoutStore;
  workoutTimerStore: WorkoutTimerStore;
  
  constructor(){
    this.routerStore = new RouterStore(this);
    this.workoutStore = new WorkoutStore(this);
    this.workoutTimerStore = new WorkoutTimerStore(this);
  }
}

export const RootStoreContext = createContext(new RootStore());  