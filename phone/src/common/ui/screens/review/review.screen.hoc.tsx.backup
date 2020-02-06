import React, {useState, useEffect, useCallback} from 'react';
import {useLocation} from 'react-router';
import {soundPlayerService as soundPlayer} from '../../../services/sound-player.service';
import {reviewDataStoreService} from '../../../services/review-data-store.service';
import {reviewTrackerService as reviewTracker} from '../../../services/review-tracker.service';
import {reviewHttpService} from '../../../services/http/review.service';
import {urlService} from '../../../services/url.service';
import {utilService} from '../../../services/util.service';
import {ReviewScreen} from './review.screen';
import {Point} from '../../../models/point';

export class ReviewScreenHoc extends React.Component {
  props: any;
  turnEnded = false;
  state: any = {
    isLoading: false
  }
  
  constructor(props){
    
    super(props);
    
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
  }

  initializeReview(points: Point[] = [], restoredReviewData = null){

    const isRestored = !!restoredReviewData;
    const reviewData = restoredReviewData || {};
    
    reviewData.points = points;
    reviewTracker.setup(reviewData, this.onTurnEnd);
    this.registerSounds(points);
    this.turnEnded = false;
    const currentPoint = reviewTracker.currentPoint();

    if(isRestored){
      this.setState({
        isLoading: false,
        currentPoint: currentPoint,
      });
    }else{
      this.setState({isLoading: false});
      this.displayPoint(currentPoint)
    }
  }
  
  componentDidMount(){
    const forceReload = urlService.getUrlParam(this.props.location.search, 'reload') === 'true';
    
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
    const storedStages = Object.assign({}, this.state, {points: null, currentPoint: null});
    reviewDataStoreService.store(storedStages, reviewTracker.data());
  }

  restoreReviewData(){
  
    const storedData = reviewDataStoreService.restore();
    
    const postedSkills = [];
    
    for (const skill of storedData.reviewData.skills) {
      
      const newSkill = [skill[0], skill[1]];
      
      if (newSkill[1] === 'sentence_dictate' || newSkill[1] === 'sentence_reverse_interpret' || newSkill[1] === 'sentence_listen_and_repeat') {
        
        newSkill[1] = 'verbal';
      }
        
      postedSkills.push(newSkill);
    }

    this.setState({isLoading: true});

    reviewHttpService.loadPointsBeingReviewed(storedData.states.mode, postedSkills).then( (response) => {

      const points = response.points;
      
      //restore reviewed state for verbal skills
      for (const point of points) {
        
        if (point.reviewedSkill === 'verbal') {
          
          for (const skill of storedData.reviewData.skills) {
            
            if (point.id === skill[0]) { 
              point.reviewedSkill = skill[1]; 
            }
          }
        }
      }
        
      const newStates = {
        isLoading: false,
        previousLevel: response.previousLevel,
        currentLevel: response.currentLevel,
      }

      this.setState({...storedData.states, ...newStates});

      this.initializeReview(points, storedData.reviewData);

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
      
      const newStates = {
        feedback: 'none',
        mode: response.mode,
        forcedMode: forcedMode,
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
      
      this.initializeReview(response.points);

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
        this.playSound(this.state.currentPoint);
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
        const key = this.state.currentPoint.googleSearchKey || this.state.currentPoint.content;
        const url = "https://www.google.com/search?safe=active&tbm=isch&q=" + key;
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
    this.playSound(this.state.currentPoint);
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
    
    const playedSoundSkills = ['interpret', 'reverse_interpret', 'sentence_dictate', 'sentence_reverse_interpret', 'sentence_listen_and_repeat']; 
    
    if( playedSoundSkills.indexOf(this.state.currentPoint.reviewedSkill) !== -1 ){
      this.playSound(this.state.currentPoint);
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
    this.turnEnded = true;
    this.finishReview();
  };

  finishReview(){

    if(reviewTracker.points.length === 0) { return; }
    
    this.setState({isLoading: true});

    const remindedTimes = this.prepareRemindedTimes();

    reviewHttpService.process(this.state.forcedMode, remindedTimes).then(response => {

      const newStates: any = {
        mode: response.mode,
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

      this.initializeReview(response.points);

    }).catch(error => {
      throw error;
    })
  }

  prepareRemindedTimes(){

    const remindedTimes = reviewTracker.remindedTimes();
    
    for (const item of remindedTimes) {
      
      let isMastered = false;
      
      for (const masteredSkill in this.state.masteredSkills) {
        
        const pointIdAndSkill = masteredSkill.split(':');
        
        if ((item.pointId === parseInt(pointIdAndSkill[0], 10)) && (item.skillSymbol === pointIdAndSkill[1])) {
          isMastered = true;
        }
      }
          
      item.isMastered = isMastered;
    }
    
    return remindedTimes;
  }

  nextReviewStage(isRight = true){

    const currentStage = this.state.stage;

    if (currentStage === 'asking') {
      
      if ( this.state.currentPoint.isNotSkill('grammar') && this.state.currentPoint.isNotSkill('sentence_listen_and_repeat') ) { 
        this.playSound(this.state.currentPoint);
      }

      if(this.state.currentPoint.isSkill('sentence_dictate'))
      {
      
        this.playSound(this.state.currentPoint);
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

  displayPoint(point: Point) {

    if(this.turnEnded){ return; }
    
    const firstListening = (this.state.currentPoint == null || this.state.currentPoint.isNotSkill('sentence_listen_and_repeat') ) && point.isSkill('sentence_listen_and_repeat');
    
    this.setState({
      stage: 'asking',
      showReminding: false,
      showExample: false,
      currentPointReminded: false,
      firstListening: firstListening,
      currentPoint: point,
      learningProgressPercent: reviewTracker.progress(),
    })

    if(point.isSkill('sentence_listen_and_repeat') && !firstListening) {
      this.playSound(point);
    }

    utilService.detectInvalidPoint(point);
  }

  registerSounds(points){

    //soundPlayer.releaseAllSounds();
    const sounds = [];

    for( const point of points){
      if( point.hasSound() ){ sounds.push(point.sound); }
      if( point.hasExampleSound() ){ sounds.push( point.mainExample.sound ); }
    }

    soundPlayer.registerSounds(sounds);
  }

  playSound(point: Point){
    
    if ( point.isNotSkill('interpret') && point.isNotSkill('reverse_interpret') ) {
      if ( point.hasExampleSound() ) {
        return soundPlayer.playSound(point.mainExample.sound); 
      }
    } else {
      if( point.hasSound() ){
        return soundPlayer.playSound(point.sound); 
      }
    }
  }

  markCurrentPointAsMastered() {
  
    if( !this.state.masteredSkills  ){
      this.setState({masteredSkills: {}});
    }

    const masteredSkills = this.state.masteredSkills || {};
    masteredSkills[this.state.currentPoint.id + ':' + this.state.currentPoint.reviewedSkill] = true;
    this.setState({masteredSkills: masteredSkills});
    
    reviewTracker.clearRemindingOfCurrentPoint();
    
    this.nextPointWithoutChecking();
  }

  nextPointWithoutChecking(){
    this.displayPoint( reviewTracker.nextPoint() );
  }
  
  render(){

    const props = {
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
