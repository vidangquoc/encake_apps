import dayjs from 'dayjs';
import { observable, decorate, action, computed } from 'mobx';
import { RootStore } from './RootStore';

export class WorkoutTimerStore{
  rootStore: RootStore;

  constructor(rootStore: RootStore){
    this.rootStore = rootStore;
  }

  @observable startTime = dayjs();
  @observable isRunning = false;
  @observable seconds = 0;

  mesure(){
    if(!this.isRunning) return;
    this.seconds = dayjs().diff(this.startTime, 'second');
    setTimeout( ()=> {this.mesure()}, 1000 );
  }

  @action startTimer(){
    this.isRunning = true;
    this.startTime = dayjs();
    this.mesure();
  }

  @action endTimer(){
    this.isRunning = false;
    this.seconds = 0;
  }

  @computed get percent(){
    return Math.min(100, (this.seconds/180)*100 )
  }

  @computed get display(){
    const minutes = Math.floor(this.seconds/60);
    const seconds = this.seconds % 60;
    return `${minutes}:${seconds}`
  }
}