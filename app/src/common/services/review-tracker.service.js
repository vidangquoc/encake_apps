class ReviewTrackerService{
  
  setup(data, onFinish, maxBigTurns) {
    this.points = data.points;
    this.turn = data.turn || 1;
    this.bigTurn = data.bigTurn || 1;
    this.remindedIndexes = data.remindedIndexes || {};
    this.onFinish = onFinish || null;
    this.maxBigTurns = maxBigTurns || 1;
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
    let previousPoint = this.currentPoint();
    let previousBigTurn = this.bigTurn;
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

  clearReminding(){

    if( this.remindedIndexes[this.turn] != null){
      let remainingIndexes = [];
      for( let index of this.remindedIndexes[this.turn] ){
        if( index !== this.currentIndex ){
          remainingIndexes.push(index);
        }
      }
      this.remindedIndexes[this.turn] = remainingIndexes;
    }
  }

  remindedTimes(){
      
    let key, point;
    let remindedTimes = {};
  
    for (let turn in this.remindedIndexes) {
  
      let indexes = this.remindedIndexes[turn];
      for (let index of Array.from(indexes)) {
      
        point = this.points[index];
      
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
  
    let remindedTimeArray = [];
  
    for (key in remindedTimes) {
    
      let times = remindedTimes[key];
      let splits = key.split('---');
    
      let pointId = parseInt(splits[0], 10);
      let reviewedSkill = splits[1];
      let skillId = parseInt(splits[2], 10);
    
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

    let total = this.points.length;

    let activeIndexes = this._activeIndexes();

    let numberOfRemindedIndexes = this.remindedIndexes[this.turn] ? this.remindedIndexes[this.turn].length : 0;

    let passed = (total - activeIndexes.length) + (activeIndexes.indexOf(this.currentIndex) - numberOfRemindedIndexes);  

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
          if (this.onFinish != null) this.onFinish(this.bigTurn);
          break;
        }else{
          this.bigTurn += 1;
        }
      }
      
      this.turn += 1; startIndex = 0;
    }
  }

  _previous() {
    
    let activeIndexes = this._activeIndexes();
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

const reviewTrackerService = new ReviewTrackerService();
export default reviewTrackerService;