import React from 'react';
import {soundPlayerService as soundPlayer} from '../../../services/sound-player.howler.service';
import {reviewTrackerService as reviewTracker} from '../../../services/review-tracker.service';
import {reviewHttpService} from '../../../services/http/review.service';
import {reviewDataStoreService} from '../../../services/review-data-store.service';
import {urlService} from '../../../services/url.service';
import {utilService} from '../../../services/util.service';
import {ReviewScreen} from './review.screen';

export class ReviewScreenHoc extends React.Component {
  
  constructor(props){
    
    super(props);
    
    this.state = {isLoading: true};
    this.onAssertingQuestionSet = this.onAssertingQuestionSet.bind(this);
    this.onActionButtonOnSkillPress = this.onActionButtonOnSkillPress.bind(this);
    this.onFirstListeningPress = this.onFirstListeningPress.bind(this);
    this.onAskingRemindButtonPress = this.onAskingRemindButtonPress.bind(this);
    this.onAskingNextButtonPress = this.onAskingNextButtonPress.bind(this);
    this.onAssertingNoButtonPress = this.onAssertingNoButtonPress.bind(this);
    this.onAssertingYesButtonPress = this.onAssertingYesButtonPress.bind(this);
    this.onReinforcingFinish = this.onReinforcingFinish.bind(this);
    this.onExamplePress = this.onExamplePress.bind(this);
    this.onModeSwitch = this.onModeSwitch.bind(this);
    this.onTurnEnd = this.onTurnEnd.bind(this);
    this.initializeReview = this.initializeReview.bind(this);
    this.handleFeedbackClose = this.handleFeedbackClose.bind(this);
    //this.updateSearchedKey = this.updateSearchedKey.bind(this);
    //this.initializeReview(true);
  }

  initializeReview(restoredReviewData = null){

    let isRestored = !!restoredReviewData;
    let reviewData = restoredReviewData || {};
    
    reviewData.points = this.state.points;
    reviewTracker.setup(reviewData, this.onTurnEnd);
    this.registerSounds(this.state.points);
    this.turnEnded = false;
    let currentPoint = reviewTracker.currentPoint();

    let states = {
      isLoading: false,
    };

    this.setState(states, () => {
      if(currentPoint){
        if( isRestored ){
          this.setState({currentPoint: currentPoint});
        }else{
          this.displayPoint( currentPoint );
        }
      }
    });

  }
  
  componentDidMount(){
    let forceReload = urlService.getUrlParam(this.props.location.search, 'reload') === 'true';
    
    if( reviewDataStoreService.dataAvailable() && !forceReload ){
      this.restoreReviewData();
    }else{
      this.loadReviewDataFromServer();
    }
  }

  componentDidUpdate(prevProps, prevState){
    this.storeReviewData();
  }

  storeReviewData(){
    let storedStages = Object.assign({}, this.state, {points: null, currentPoint: null});
    reviewDataStoreService.store(storedStages, reviewTracker.data());
  }

  restoreReviewData(){
  
    let storedData = reviewDataStoreService.restore();
    
    let postedSkills = [];
    
    for (var skill of storedData.reviewData.skills) {
      
      let newSkill = [skill[0], skill[1]];
      
      if (newSkill[1] === 'sentence_dictate' || newSkill[1] === 'sentence_reverse_interpret' || newSkill[1] === 'sentence_listen_and_repeat') {
        
        newSkill[1] = 'verbal';
      }
        
      postedSkills.push(newSkill);
    }

    reviewHttpService.loadPointsBeingReviewed(storedData.states.mode, postedSkills).then( (response) => {

      let points = response.points;
      
      //restore reviewed state for verbal skills
      for (let point of points) {
        
        if (point.reviewedSkill === 'verbal') {
          
          for (skill of storedData.reviewData.skills) {
            
            if (point.id === skill[0]) { 
              point.reviewedSkill = skill[1]; 
            }
          }
        }
      }
        
      let newStates = {
        isLoading: true,
        points: points,
        previousLevel: response.previousLevel,
        currentLevel: response.currentLevel,
      }

      let states = Object.assign({}, storedData.states, newStates)

      this.setState(states, () => {
        this.initializeReview(storedData.reviewData);
      })

    }).catch( (error) => {

      if (error.response && error.response.status === 409) { //reviewed skills have been updated
        this.loadReviewDataFromServer();
      }else{
        throw error;
      }
    });
  }

  loadReviewDataFromServer(forcedMode = null){

    forcedMode = (forcedMode != null) ? forcedMode : this.state.forcedMode || 'none';

    this.setState({isLoading: true})

    reviewHttpService.init(forcedMode).then(response => {

      let newStates = {
        feedback: 'none',
        mode: response.mode,
        forcedMode: forcedMode,
        points: response.points,
        numberOfDuePoints: response.numberOfDuePoints,
        numberOfTotalPoints: response.numberOfTotalPoints,
        previousLevel: response.previousLevel,
        currentLevel: response.currentLevel,
        currentScore: response.currentScore,
      }

      if( response.points.length  === 0){
          newStates.feedback = 'no-more-points';
          newStates.forcedMode = forcedMode;
      }
      
      this.setState(newStates, () => {
        this.initializeReview();
      })

    }).catch(error => {
      throw error;
    })
    
  }

  onAssertingQuestionSet(assertingQuestion){
    this.setState({
      assertingQuestion: assertingQuestion
    })
  }

  onAssertingNoButtonPress(){
    this.nextReviewStage(false);
  }

  onActionButtonOnSkillPress({action}){
    
    switch(action){
      case 'play_sound' :{
        this.playSound();
        break;
      }
      case 'master': {
        this.markCurrentPointAsMastered();
        break;
      }
      case 'view_example': {
        this.setState({
          showExample: true,
        });
        break;
      }
      case 'search_image': {
        let key = this.state.currentPoint.googleSearchKey || this.state.currentPoint.content;
        let url = "https://www.google.com/search?safe=active&tbm=isch&q=" + key;
        window.open(url);
        break;
      }
      case 'view_lesson': {
        alert("View Lesson");
        //this.onLessonView(this.state.currentPoint.lessonId);
        break;
      }
      case 'edit' : {
        this.props.history.push('/edit-point/' + this.state.currentPoint.id);
        break;
      }
      default : {
        //do nothing
      }
    }
  }

  onFirstListeningPress(){
    this.playSound();
    this.setState({
      firstListening: false,
    })
  }

  onAskingRemindButtonPress(){
    
    this.setState({
      showReminding: true,
      currentPointReminded: true,
    })
    
    reviewTracker.recordReminding();
    
    let playedSoundSkills = ['interpret', 'reverse_interpret', 'sentence_dictate', 'sentence_reverse_interpret', 'sentence_listen_and_repeat']; 
    
    if( playedSoundSkills.indexOf(this.state.currentPoint.reviewedSkill) !== -1 ){
      this.playSound();
    }
  }

  onAskingNextButtonPress(){
    this.nextReviewStage();  
  }

  onAssertingYesButtonPress(){
    this.nextReviewStage();
  }

  onReinforcingFinish(){
    this.nextReviewStage()
  }

  onExamplePress({word}){
    this.setState({
      feedback: 'point-search',
      searchedKey: word,
      searchedExample: this.state.currentPoint.mainExample,
    })
  }

  onModeSwitch({mode}){
    this.loadReviewDataFromServer(mode)
  }

  handleFeedbackClose(){
    this.setState({feedback: 'none'});
  }

  onTurnEnd() {
    this.turnEnded = true; //$scope.review.phase_ended = true;
    this.finishReview(); //if (!previewing_lesson) { return finish_review(); }
  };

  finishReview(){

    if(this.state.points.length === 0) { return; }
    
    this.setState({isLoading: true});

    //$scope.disable_window_keyup();
    let remindedTimes = this.prepareRemindedTimes();

    reviewHttpService.process(this.state.forcedMode, remindedTimes).then(response => {

      let newStates = {
        mode: response.mode,
        points: response.points,
        numberOfDuePoints: response.numberOfDuePoints,
        numberOfTotalPoints: this.state.numberOfTotalPoints + response.numberOfLearntPoints,
        currentScore: response.currentScore,
      };

      if(response.levelChanged){
        newStates.previousLevel = response.previousLevel;
        newStates.currentLevel = response.currentLevel;
      }

      if(response.opportunity){
        newStates.opportunity = response.opportunity;
        newStates.feedback = 'opportunity';
      }else if(response.levelChanged){
        newStates.newLevel = response.currentLevel;
        newStates.feedback = 'new-level';
      }else if(response.overcomeFriends.length > 0){
        newStates.overcomeFriends = response.overcomeFriends;
        newStates.actionId = response.actionId;
        newStates.feedback = 'overcome-friends';
      }else if(response.points.length === 0){
        newStates.forcedMode = this.state.forcedMode;
        newStates.feedback = 'no-more-points';
      }else{
        
        if(response.numberOfRewardedLuckyStars > 0){
          newStates.numberOfRewardedLuckyStars = response.numberOfRewardedLuckyStars;
          newStates.feedback = 'notifications';
        }

        if(response.scoreChange > 0){
          newStates.scoreChange = response.scoreChange;
          newStates.feedback = 'notifications';
        }
      }

      this.setState( newStates, () => {
        this.initializeReview();
      })

    }).catch(error => {
      throw error;
    })
  }

  prepareRemindedTimes(){

    let remindedTimes = reviewTracker.remindedTimes();
    
    for (let item of remindedTimes) {
      
      let isMastered = false;
      
      for (let masteredSkill in this.state.masteredSkills) {
        
        let pointIdAndSkill = masteredSkill.split(':');
        
        if ((item.pointId === parseInt(pointIdAndSkill[0], 10)) && (item.skillSymbol === pointIdAndSkill[1])) {
          isMastered = true;
        }
      }
          
      item.isMastered = isMastered;
    }
    
    return remindedTimes;
  }

  nextReviewStage(isRight){

    if (isRight == null) { isRight = true; }

    var currentStage = this.state.stage;

    if (currentStage === 'asking') {
      
      if ( this.state.currentPoint.isNotSkill('grammar') && this.state.currentPoint.isNotSkill('sentence_listen_and_repeat') ) { 
        this.playSound();
      }

      if(this.state.currentPoint.isSkill('sentence_dictate'))
      {
      
        this.playSound();
        this.displayPoint(reviewTracker.nextPoint());
      
      } else if ( this.state.currentPointReminded  ) {

        if(this.state.currentPoint.isSkill('interpret')){
          this.setState({stage: 'reinforcing'});
        }else{
          this.displayPoint(reviewTracker.nextPoint());
        }

      } else {
        this.setState({stage: 'asserting'});
      }

    } else if (currentStage === 'asserting') { //stage is asserting
      
      if (!isRight) {
        reviewTracker.recordReminding();
      }
      
      if(this.state.currentPoint.isSkill('interpret')){
        this.setState({stage: 'reinforcing'});
      }else{
        this.displayPoint(reviewTracker.nextPoint());
      }
    }
    else
    {
      this.displayPoint(reviewTracker.nextPoint());
    }
  }

  displayPoint(point) {

    if(this.turnEnded){ return; }
    
    let firstListening = (this.state.currentPoint == null || this.state.currentPoint.isNotSkill('sentence_listen_and_repeat') ) && point.isSkill('sentence_listen_and_repeat');
    
    let newStates = Object.assign({}, this.reviewResetStates(), {
      firstListening: firstListening,
      currentPoint: point,
      learningProgressPercent: reviewTracker.progress(),
    })

    this.setState(newStates, () => {
      if( this.state.currentPoint.isSkill('sentence_listen_and_repeat') && !firstListening) {
        this.playSound();
      }
      utilService.detectInvalidPoint(this.state.currentPoint);
    });
  }

  reviewResetStates() {

    return {
      stage: 'asking',
      showReminding: false,
      showExample: false,
      currentPointReminded: false,
      //recorded: null,
    };
  }

  registerSounds(points){

    //soundPlayer.releaseAllSounds();
    let sounds = [];

    for( let point of points){
      if( point.hasSound() ){ sounds.push(point.sound); }
      if( point.hasExampleSound() ){ sounds.push( point.mainExample.sound ); }
    }

    soundPlayer.registerSounds(sounds);
  }

  playSound(){
    
    if ( this.state.currentPoint.isNotSkill('interpret') && this.state.currentPoint.isNotSkill('reverse_interpret') ) {
      if ( this.state.currentPoint.hasExampleSound() ) {
        return soundPlayer.playSound(this.state.currentPoint.mainExample.sound); 
      }
    } else {
      if( this.state.currentPoint.hasSound() ){
        return soundPlayer.playSound(this.state.currentPoint.sound); 
      }
    }
  }

  markCurrentPointAsMastered() {
  
    if( !this.state.masteredSkills  ){
      this.setState({masteredSkills: {}});
    }

    let masteredSkills = this.state.masteredSkills || {};
    masteredSkills[this.state.currentPoint.id + ':' + this.state.currentPoint.reviewedSkill] = true;
    this.setState({masteredSkills: masteredSkills});
    
    reviewTracker.clearReminding();
    
    this.nextPointWithoutChecking();
  }

  nextPointWithoutChecking(){
    this.displayPoint( reviewTracker.nextPoint() );
  }
  
  //updateSearchedKey(key){
  //  this.setState({searchedKey: key});
  //}

  render(){

    let props = {
      isLoading: this.state.isLoading,
      point: this.state.currentPoint || {},
      pointTypes: this.state.pointTypes || {},
      stage: this.state.stage || 'asking',
      showReminding: this.state.showReminding || false,
      showExample: this.state.showExample || false,
      firstListening: this.state.firstListening || false,
      assertingQuestion: this.state.assertingQuestion || '',
      learningProgressPercent: this.state.learningProgressPercent || 0,
      //onRemindButtonPressed: this.onRemindButtonPressed,
      onAssertingQuestionSet: this.onAssertingQuestionSet,
      onAssertingNoButtonPress: this.onAssertingNoButtonPress,
      onActionButtonOnSkillPress: this.onActionButtonOnSkillPress,
      onFirstListeningPress: this.onFirstListeningPress,
      onAskingRemindButtonPress: this.onAskingRemindButtonPress,
      onAskingNextButtonPress: this.onAskingNextButtonPress,
      onAssertingYesButtonPress: this.onAssertingYesButtonPress,
      onReinforcingFinish: this.onReinforcingFinish,
      onExamplePress: this.onExamplePress,
      //for level
      previousLevel: this.state.previousLevel,
      currentLevel: this.state.currentLevel,
      currentScore: this.state.currentScore || 0,
      //for review mode
      mode: this.state.mode || '',
      onModeSwitch: this.onModeSwitch,
      numberOfTotalPoints: this.state.numberOfTotalPoints || 0,
      numberOfDuePoints: this.state.numberOfDuePoints || 0,
      //feedbacks
      feedback: this.state.feedback || 'none',
      onFeedbackClose: this.handleFeedbackClose,
      newLevel: this.state.newLevel,
      opportunity: this.state.opportunity,
      actionId: this.state.actionId,
      overcomeFriends: this.state.overcomeFriends,
      numberOfRewardedLuckyStars: this.state.numberOfRewardedLuckyStars,
      scoreChange: this.state.scoreChange,
      searchedKey: this.state.searchedKey,
      searchedExample: this.state.searchedExample,
      //onSearchedKeyChange: this.updateSearchedKey,
      forcedMode: this.state.forcedMode || 'none',
    }

    return <ReviewScreen {...props} />
  };
}
