import {Point} from '../models/point';

class ReviewTrackerService{
  points: Point[];
  turn: number;
  bigTurn: number;
  remindedIndexes: any;
  onFinish: Function;
  maxBigTurns: number;
  currentIndex: number;

  setup(data, onFinish = null, maxBigTurns = 1) {
    this.points = data.points;
    this.turn = data.turn || 1;
    this.bigTurn = data.bigTurn || 1;
    this.maxBigTurns = maxBigTurns;
    this.remindedIndexes = data.remindedIndexes || {};
    this.onFinish = onFinish || null;
    this.currentIndex = data.currentIndex || 0;
  }

  data(){

    let pointIds = [];
    let skills = [];

    if( this.points ){
      
      pointIds = this.points.map( (point) => {
        return point.id;
      });
      
      skills = this.points.map( (point) => {
        return [point.id, point.reviewedSkill];
      });
    }

    return {pointIds: pointIds, skills: skills, turn: this.turn, bigTurn: this.bigTurn, remindedIndexes: this.remindedIndexes, currentIndex: this.currentIndex};
  }

  currentPoint(){
    return this.points[this.currentIndex];
  }

  nextPoint(){
    const previousPoint = this.currentPoint();
    const previousBigTurn = this.bigTurn;
    this._next();
    if (this.currentPoint().id === previousPoint.id && 
        this.currentPoint().reviewedSkill === previousPoint.reviewedSkill && 
        this.bigTurn === previousBigTurn) 
    {
      this._next();
    }
    
    return this.currentPoint();
  }

  previousPoint(){
    this._previous();
    return this.currentPoint();
  }

  recordReminding(){

    if ( !( this.turn in this.remindedIndexes) ) {
      this.remindedIndexes[this.turn] = [];
    }

    if( this.remindedIndexes[this.turn].indexOf(this.currentIndex) === -1 ){
      this.remindedIndexes[this.turn].push(this.currentIndex);
    }
    
    
  }

  clearRemindingOfCurrentPoint(){

    if( this.remindedIndexes[this.turn] != null){
      const remainingIndexes = [];
      for( const index of this.remindedIndexes[this.turn] ){
        if( index !== this.currentIndex ){
          remainingIndexes.push(index);
        }
      }
      this.remindedIndexes[this.turn] = remainingIndexes;
    }
  }

  remindedTimes(){
      
    let key, point;
    const remindedTimes = {};
  
    for (const turn in this.remindedIndexes) {
  
      const indexes = this.remindedIndexes[turn];
      for (const index of Array.from(indexes)) {
      
        point = this.points[index as number];
      
        key = point.id + "---" + point.reviewedSkill + ((point.skillId != null) ? `---${point.skillId}` : "");
      
        if (remindedTimes[key] != null) {
          remindedTimes[key] += 1;
        } else {
          remindedTimes[key] = 1;
        }
      }
    }
      
    for (point of this.points) {
      key = point.id + "---" + point.reviewedSkill + ((point.skillId != null) ? `---${point.skillId}` : "");
      if ((remindedTimes[key] == null)) { remindedTimes[key] = 0; }
    }
  
    const remindedTimeArray = [];
  
    for (key in remindedTimes) {
    
      const times = remindedTimes[key];
      const splits = key.split('---');
    
      const pointId = parseInt(splits[0], 10);
      const reviewedSkill = splits[1];
      const skillId = parseInt(splits[2], 10);
    
      remindedTimeArray.push({pointId, skillSymbol: reviewedSkill, skillId, remindedTimes: times});
    }
    
    return remindedTimeArray;
  }

  pointCount(){ 
    return this.points.length; 
  }
    
  indexOfCurrentPoint() { 
    return this.currentIndex; 
  }
  
  progress() {

    const total = this.points.length;

    const activeIndexes = this._activeIndexes();

    const numberOfRemindedIndexes = this.remindedIndexes[this.turn] ? this.remindedIndexes[this.turn].length : 0;

    const passed = (total - activeIndexes.length) + (activeIndexes.indexOf(this.currentIndex) - numberOfRemindedIndexes);  

    return (passed*100)/total;
  }

  _next() {
      
    let startIndex = this.currentIndex + 1;
  
    while (true) {
      
      let indexFound = false;
      for(let index = startIndex; index < this.points.length; index ++){
        if( this._activeIndexes().includes(index) ){
          this.currentIndex = index;
          indexFound = true;
          break;
        }
      }  

      if(indexFound) break; 

      if ( this._currentTurnHasNoRemindedIndexes() ) {
        if (this.bigTurn >= this.maxBigTurns) {
          if (this.onFinish != null){
            this.onFinish(this.bigTurn);
          }
          //reset turn and bigTurn
          this.bigTurn = 1;
          this.turn = 1;
          break;
        }else{
          this.bigTurn += 1; // increase bigTurn, don't reset turn because it will break the reminding data
        }
      }
      
      this.turn += 1; startIndex = 0;
    }
  }

  _previous() {
    
    const activeIndexes = this._activeIndexes();
    let index = this.currentIndex;

    while (index > 0) {  
      index -= 1;
      if ( activeIndexes.includes(index) ) {
        this.currentIndex = index;
        break; 
      }
    }
  }

   _activeIndexes() {

    let activeIndexes =  this.remindedIndexes[this.turn - 1];
    
    if ((activeIndexes == null)) { activeIndexes = (this.points.map((point, index) => index)); }
    
    return activeIndexes;
   }
   
   _currentTurnHasNoRemindedIndexes()
   {
      if( this.remindedIndexes[this.turn] == null || this.remindedIndexes[this.turn].length === 0 ) return true;
      return false;      
   }
   
}

export const reviewTrackerService = new ReviewTrackerService();