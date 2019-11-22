import { RootStore } from "./RootStore";
import {decorate, observable} from 'mobx';

type WorkoutDay = 'a' | 'b';

interface WorkoutHistory{
  [key: string]: Array<{
    exercise: string;
    value: string;
  }>
}

interface CurrentExercise{
  weight: number;
  reps: number;
  numSets: number;
  exercise: string;
  sets: string[];
}

export class WorkoutStore{
  rootStore: RootStore;
  
  constructor(rootStore: RootStore){
    this.rootStore = rootStore;
  }

  @observable currentSquat: number = 0;
  @observable currentBenchPress: number = 0;
  @observable currentOverheadPress: number = 0;
  @observable currentDeadLift: number = 0;
  @observable currentBabellRow: number = 0;
  @observable lastWorkoutType: WorkoutDay = 'a';
  @observable currentExercises: CurrentExercise[] = [];
  @observable history: WorkoutHistory = {};
}