import React, {useState, useEffect} from 'react';
import {useLocation} from 'react-router';
import {soundPlayerService as soundPlayer} from '../../../services/sound-player/sound-player.service';
import {reviewDataStoreService} from '../../../services/review-data-store.service';
import {reviewTrackerService as reviewTracker} from '../../../services/review-tracker.service';
import {reviewHttpService} from '../../../services/http/review.service';
import {pointHttpService} from '../../../services/http/point.service';
import {urlService} from '../../../services/url.service';
import {utilService} from '../../../services/util.service';
import {ReviewScreen} from './review.screen';
import {Point} from '../../../models/point';
import {Level} from '../../../models/level';
import {Opportunity } from '../../../models/opportunity';
import {ReviewStage} from './review-stage';
import {ReviewFeedback} from './review-feedback';
import {eventManager} from '../../../services/event-manager';
import {Linking} from 'react-native';
import {Colors} from '../../styles/colors';
import {Platform} from 'react-native';

export const ReviewScreenHoc = () => {

  const [state, setState] = useState({
    isLoading: true,
    currentPoint: new Point(),
    currentPointReminded: false,
    pointTypes: {} as any,
    stage: 'asking' as ReviewStage,
    showReminding: false,
    showExample: false,
    firstListening: false,
    assertingQuestion: '',
    learningProgressPercent: 0,
    masteredSkills: {} as any,
    //level
    previousLevel: new Level(),
    currentLevel: new Level(),
    currentScore: 0,
    //review mode
    mode: 'none',
    numberOfTotalPoints: 0,
    numberOfDuePoints: 0,
    //feedbacks
    feedback: 'none' as ReviewFeedback,
    newLevel: new Level(),
    opportunity: new Opportunity(),
    actionId: 0,
    overcomeFriends: [],
    numberOfRewardedLuckyStars: 0,
    scoreChange: 0,
    searchedKey: '',
    forcedMode: 'none',
    turnEnded: false,
  });

  const handleAssertingQuestionSet = (assertingQuestion: string) => {
    setState({...state, 
      assertingQuestion: assertingQuestion
    })
  }

  const handleAssertingNoButtonPress = () => {
    nextReviewStage(false);
  }

  const handleActionButtonOnSkillPress = ({action}) => {
    switch(action){
      case 'play_sound' :{
        playSound(state.currentPoint);
        break;
      }
      case 'master': {
        markCurrentPointAsMastered();
        break;
      }
      case 'view_example': {
        setState( (s) => {return { ...s,
          showExample: true,
        }});
        break;
      }
      case 'search_image': {
        const key = state.currentPoint.googleSearchKey || state.currentPoint.content;
        const url = "https://www.google.com/search?safe=active&tbm=isch&q=" + key;
        if(Platform.OS === 'web'){
          window.open(url, '_blank');
        }else{
          Linking.openURL(url).catch((error) => {
            eventManager.emitGlobal('OPEN_TOAST', {message: 'Không thể mở liên kết', color: Colors.danger});
            eventManager.emitGlobal('LOG_ERROR', {error: error});
          });
        }
        break;
      }
      case 'view_lesson': {
        console.log("View Lesson");
        //this.onLessonView(this.state.currentPoint.lessonId);
        break;
      }
      case 'edit' : {
        eventManager.emitGlobal('GO_TO', {path: '/edit-point/' + state.currentPoint.id});
        break;
      }
      default : {
        //do nothing
      }
    }
  }

  const handleFirstListeningPress = () => {
    playSound(state.currentPoint);
    setState({...state,
      firstListening: false,
    })
  }

  const handleAskingRemindButtonPress = () => {
    setState({...state,
      showReminding: true,
      currentPointReminded: true,
    })
    
    reviewTracker.recordReminding();
    
    const playedSoundSkills = ['interpret', 'reverse_interpret', 'sentence_dictate', 'sentence_reverse_interpret', 'sentence_listen_and_repeat']; 
    
    if( playedSoundSkills.indexOf(state.currentPoint.reviewedSkill) !== -1 ){
      playSound(state.currentPoint);
    }
  }

  const handleAskingNextButtonPress = () => {
    nextReviewStage();
  }

  const handleAssertingYesButtonPress = () => {
    nextReviewStage();
  }

  const handleReinforcingFinish = () => {
    nextReviewStage();
  }

  const handleExamplePress = ({word}) => {
    setState({...state,
      feedback: 'point-search',
      searchedKey: word,
      //searchedExample: state.currentPoint.mainExample,
    })
  }

  const handleModeSwitch = ({mode}) => {
    loadReviewDataFromServer(mode)
  }

  const handleFeedbackClose = () => {
    setState({...state, feedback: 'none'});
  }

  const markCurrentPointAsMastered = () => {

    const masteredSkills = state.masteredSkills;
    masteredSkills[state.currentPoint.id + ':' + state.currentPoint.reviewedSkill] = true;
    setState({...state, masteredSkills: masteredSkills});
    
    reviewTracker.clearRemindingOfCurrentPoint();
    
    nextPointWithoutChecking();
  }

  const nextPointWithoutChecking = () => {
    displayPoint(reviewTracker.nextPoint());
  }

  const nextReviewStage = (isRight = true) => {

    const stage = state.stage;

    if (stage === 'asking') {
      
      if ( state.currentPoint.isNotSkill('grammar') && state.currentPoint.isNotSkill('sentence_listen_and_repeat') ) { 
        playSound(state.currentPoint);
      }

      if(state.currentPoint.isSkill('sentence_dictate'))
      {
      
        playSound(state.currentPoint);
        displayPoint(reviewTracker.nextPoint());
      
      } else if (state.currentPointReminded  ) {

        if(state.currentPoint.isSkill('interpret')){
          setState({...state, stage: 'reinforcing'});
        }else{
          displayPoint(reviewTracker.nextPoint());
        }

      } else {
        setState({...state, stage: 'asserting'});
      }

    } else if (stage === 'asserting') { //stage is asserting
      
      if (!isRight) {
        reviewTracker.recordReminding();
      }
      
      if(state.currentPoint.isSkill('interpret')){
        setState({...state, stage: 'reinforcing'});
      }else{
        displayPoint(reviewTracker.nextPoint());
      }
    }
    else
    {
      displayPoint(reviewTracker.nextPoint());
    }
  }

  const displayPoint = (point: Point) => {

    setState( (s) => {

      if(s.turnEnded) {
        return s;
      }
      
      const firstListening = (s.currentPoint == null || s.currentPoint.isNotSkill('sentence_listen_and_repeat') ) && point.isSkill('sentence_listen_and_repeat');
      
      if(point.isSkill('sentence_listen_and_repeat') && !firstListening) {
        playSound(point);
      }

      return { ...s, 
        stage: 'asking',
        showReminding: false,
        showExample: false,
        currentPointReminded: false,
        firstListening: firstListening,
        currentPoint: point,
        learningProgressPercent: reviewTracker.progress(),
      }
    })

    utilService.detectInvalidPoint(point);
  };

  const playSound = (point: Point) => {
    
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

  const startReviewBatch = (points: Point[] = [], restoredReviewData = null) => {

    const prepareRemindedTimes = () => {

      const remindedTimes = reviewTracker.remindedTimes();
      
      for (const item of remindedTimes) {
        
        let isMastered = false;
        
        for (const masteredSkill in state.masteredSkills) {
          
          const pointIdAndSkill = masteredSkill.split(':');
          
          if ((item.pointId === parseInt(pointIdAndSkill[0], 10)) && (item.skillSymbol === pointIdAndSkill[1])) {
            isMastered = true;
          }
        }
            
        item.isMastered = isMastered;
      }
      
      return remindedTimes;
    }

    const endReviewBatch = () => {
  
      if(reviewTracker.points.length === 0) { return; }
      
      setState((s) => { return {...s,
        isLoading: true, 
        turnEnded: true
      }});
  
      const remindedTimes = prepareRemindedTimes();
  
      reviewHttpService.process(state.forcedMode, remindedTimes).then(response => {
  
        const newStates: any = {
          isLoading: false,
          mode: response.mode,
          numberOfDuePoints: response.numberOfDuePoints,
          numberOfTotalPoints: state.numberOfTotalPoints + response.numberOfLearntPoints,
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
          newStates.forcedMode = state.forcedMode;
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

        setState((s) => {
          return {...s, ...newStates}
        });
  
        startReviewBatch(response.points);
  
      }).catch(error => {
        eventManager.emitGlobal('HANDLE_ERROR', {error: error, showErrorBox: true});
      })
    }

    const registerSounds = (points) => {
      soundPlayer.releaseAllSounds();
      const sounds = [];
      for( const point of points){
        if( point.hasSound() ){ sounds.push(point.sound); }
        if( point.hasExampleSound() ){ sounds.push( point.mainExample.sound ); }
      }
      soundPlayer.createSounds(sounds);
    }

    const isRestored = !!restoredReviewData;
    const reviewData = restoredReviewData || {};
    
    reviewData.points = points;
    reviewTracker.setup(reviewData, endReviewBatch);
    registerSounds(points);
    const currentPoint = reviewTracker.currentPoint();

    if(isRestored){
      setState((s) => {
        return {...s, 
          turnEnded: false,
          currentPoint: currentPoint,
        }
      })
    }else{
      setState((s) => {
        return {...s, 
          turnEnded: false,
        }
      })
      displayPoint(currentPoint)
    }
  };
  
  const loadReviewDataFromServer = async(forcedMode = null) => {

    forcedMode = (forcedMode != null) ? forcedMode : state.forcedMode || 'none';

    setState((s) => {
      return {...s, isLoading: true};
    });

    try{

      const pointTypes = await pointHttpService.getTypes();

      const response = await reviewHttpService.init(forcedMode);

      const newStates = {
        isLoading: false,
        pointTypes: pointTypes,
        feedback: 'none' as ReviewFeedback,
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

      setState((s) => {
        return {...s, ...newStates};
      });

      startReviewBatch(response.points);

    }catch(error){
      eventManager.emitGlobal('HANDLE_ERROR', {error: error, showErrorBox: true});
    }
  };  

  //On Component Loaded
  const location = useLocation();
  useEffect(()=> {

    const restoreReviewData = () => {

      const storedData = reviewDataStoreService.restore();
      
      const postedSkills = [];
      
      for (const skill of storedData.reviewData.skills) {
        
        const newSkill = [skill[0], skill[1]];
        
        if (newSkill[1] === 'sentence_dictate' || newSkill[1] === 'sentence_reverse_interpret' || newSkill[1] === 'sentence_listen_and_repeat') {
          
          newSkill[1] = 'verbal';
        }
          
        postedSkills.push(newSkill);
      }
  
      setState({...state, isLoading: true});
  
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
  
        setState({...storedData.states, ...newStates});
  
        startReviewBatch(points, storedData.reviewData);
  
      }).catch( (error) => {
  
        if (error.response && error.response.status === 409) { //reviewed skills have been updated
          loadReviewDataFromServer();
        }else{
          eventManager.emitGlobal('HANDLE_ERROR', {error: error, showErrorBox: true});
        }
      });
    }

    const forceReload = urlService.getUrlParam(location.search, 'reload') === 'true';
    if( reviewDataStoreService.dataAvailable() && !forceReload ){
      restoreReviewData();
    }else{
      loadReviewDataFromServer();
    } 

  },[]);

  //Save review data on every state change
  useEffect(() => {
    reviewDataStoreService.store(Object.assign({}, state, {points: null, currentPoint: null}), reviewTracker.data());
  });
  //

  const props = {
    isLoading: state.isLoading,
    point: state.currentPoint,
    pointTypes: state.pointTypes,
    stage: state.stage,
    showReminding: state.showReminding,
    showExample: state.showExample,
    firstListening: state.firstListening,
    assertingQuestion: state.assertingQuestion,
    learningProgressPercent: state.learningProgressPercent,
    //onRemindButtonPressed: handleRemindButtonPressed,
    onAskingRemindButtonPress: handleAskingRemindButtonPress,
    onAskingNextButtonPress: handleAskingNextButtonPress,
    onAssertingQuestionSet: handleAssertingQuestionSet,
    onAssertingNoButtonPress: handleAssertingNoButtonPress,
    onAssertingYesButtonPress: handleAssertingYesButtonPress,
    onActionButtonOnSkillPress: handleActionButtonOnSkillPress,
    onFirstListeningPress: handleFirstListeningPress,
    onReinforcingFinish: handleReinforcingFinish,
    onExamplePress: handleExamplePress,
    //for level
    previousLevel: state.previousLevel,
    currentLevel: state.currentLevel,
    currentScore: state.currentScore || 0,
    //for review mode
    mode: state.mode || '',
    numberOfTotalPoints: state.numberOfTotalPoints || 0,
    numberOfDuePoints: state.numberOfDuePoints || 0,
    onModeSwitch: handleModeSwitch,
    //feedbacks
    feedback: state.feedback || 'none',
    newLevel: state.newLevel,
    opportunity: state.opportunity,
    actionId: state.actionId,
    overcomeFriends: state.overcomeFriends,
    numberOfRewardedLuckyStars: state.numberOfRewardedLuckyStars,
    scoreChange: state.scoreChange,
    searchedKey: state.searchedKey,
    onFeedbackClose: handleFeedbackClose,
    //searchedExample: state.searchedExample,
    //onSearchedKeyChange: this.updateSearchedKey,
    forcedMode: state.forcedMode || 'none'
  }

  return <ReviewScreen {...props} />
}