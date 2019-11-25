import React, {useState} from 'react';
import {PropTypes} from 'prop-types';
import FullScreenHeight from './full-screen-height';
import {ReviewPane} from './review-pane';
import {BottomButtons} from './bottom-buttons';
import {LevelAndProgressHoc} from './level-and-progress';
import {FeedbackNewLevel} from './feedback-new-level';
import {FeedbackOpportunityHoc} from './feedback-opportunity';
import {FeedbackFriendTeaserHoc} from './feedback-friend-teaser';
import {FeedbackNotifications} from './feedback-notifications';
import {FeedbackPointSearchHoc} from './feedback-point-search';
import {FeedbackNoMorePoints} from './feedback-no-more-points';
import {AppLoader} from '../../ui';
import {ReviewMode} from './review-mode';
import {utilService} from '../../logic';
import {functionCaller} from '../../common';

function Review(props){
  
  const[assertingQuestion, setAssertingQuestion] = useState('');
  const feedback = props.feedback;
  const call = functionCaller.setCallerName('review-ui');

  if( props.isLoading ){
    return <AppLoader />;
  }else if( feedback === 'none' && utilService.isEmpty(props.point) ){
    return null;
  }

  function handleAssertingQuestionSet(question){
    setAssertingQuestion(question)
  }

  function handleExampleClick(clickedWord){
    call('example-click', props.onExampleClick, {word: clickedWord})
  }

  function handleOnScreenActionButtonOnSkillClick(action){
    call('on-screen-action-button-on-skill-click', props.onActionButtonOnSkillClick, {action})
  }

  function handleActionButtonOnSkillClick(action){
    call('action-button-on-skill-click', props.onActionButtonOnSkillClick, {action})
  }

  function handleFirstListeningOnScreenClick(){
    call('start-listen-on-screen-button-click', props.onFirstListeningClick)
  }
  
  function handleAskingRemindButtonClick(){
    call('asking-remind-button-click', props.onAskingRemindButtonClick)
  }

  function handleAskingNextButtonClick(){
    call('asking-remind-button-click', props.onAskingNextButtonClick)
  }

  function handleAssertingNoButtonClick(){
    call('asserting-no-button-click', props.onAssertingNoButtonClick)
  }

  function handleAssertingYesButtonClick(){
    call('asserting-yes-button-click', props.onAssertingYesButtonClick)
  }

  function handleReinforcingFinish(){
    call('reinforcing-finish', props.onReinforcingFinish)
  }

  function handleFirstListeningClick(){
    call('start-listen-button-click', props.onFirstListeningClick)
  }

  function handleFeedbackClose(){
    call('feedback-close', props.onFeedbackClose)
  }

  function handleModeSwitch(newMode){
    call('mode-switch', props.onModeSwitch, {mode: newMode});
  }

  function handleOnScreenModeSwitch(newMode){
    call('on-screen-mode-switch', props.onModeSwitch, {mode: newMode});
  }
  
  return(
      
<div id="review-page">
  {feedback === 'none' ? (
    <FullScreenHeight>
      <ReviewPane 
        stage={props.stage} 
        showExample={props.showReminding} 
        showReminding={props.showReminding}
        firstListening={props.firstListening}
        point={props.point}
        pointTypes={props.pointTypes}
        onExampleClick={handleExampleClick}
        onActionButtonOnSkillClick={handleOnScreenActionButtonOnSkillClick}
        onFirstListeningClick={handleFirstListeningOnScreenClick}
        onAssertingQuestionSet={handleAssertingQuestionSet}
      />
      <BottomButtons 
        point={props.point}
        stage={props.stage}
        firstListening={props.firstListening}
        showReminding={props.showReminding}
        assertingQuestion={assertingQuestion}
        onActionButtonOnSkillClick={handleActionButtonOnSkillClick}
        onAskingRemindButtonClick={handleAskingRemindButtonClick}
        onAskingNextButtonClick={handleAskingNextButtonClick}
        onAssertingNoButtonClick={handleAssertingNoButtonClick}
        onAssertingYesButtonClick={handleAssertingYesButtonClick}
        onReinforcingFinish={handleReinforcingFinish}
        onFirstListeningClick={handleFirstListeningClick}
      />
      <LevelAndProgressHoc 
        previousLevel={props.previousLevel} 
        currentLevel={props.currentLevel}
        currentScore={props.currentScore}
        learningProgressPercent={props.learningProgressPercent}
      />
      <ReviewMode 
        mode={props.mode}
        numberOfTotalPoints={props.numberOfTotalPoints}
        numberOfDuePoints={props.numberOfDuePoints}
        onModeSwitch={handleModeSwitch}
      />
    </FullScreenHeight>
  ) 
  : 
  (
    <FullScreenHeight>
      {feedback === 'new-level' &&
        <FeedbackNewLevel 
          newLevel={props.newLevel} 
          onFeedbackClose={handleFeedbackClose} 
        />
      }
      {feedback === 'opportunity' &&
        <FeedbackOpportunityHoc 
          opportunity={props.opportunity} 
          onFeedbackClose={handleFeedbackClose} 
        />
      }
      {feedback === 'overcome-friends' &&
        <FeedbackFriendTeaserHoc 
          actionId={props.actionId} 
          friendNames={props.overcomeFriends} 
          onFeedbackClose={handleFeedbackClose} 
        />
      }
      {feedback === 'notifications' &&
        <FeedbackNotifications 
          numberOfRewardedLuckyStars={props.numberOfRewardedLuckyStars} 
          scoreChange={props.scoreChange} 
          onFeedbackClose={handleFeedbackClose} 
        />
      }
      {feedback === 'point-search' &&
        <FeedbackPointSearchHoc 
          searchedKey={props.searchedKey} 
          //onSearchedKeyChange={props.onSearchedKeyChange} 
          searchedExample={props.searchedExample} 
          onFeedbackClose={handleFeedbackClose} 
        />
      }
      {feedback === 'no-more-points' &&
        <FeedbackNoMorePoints 
          forMode={props.forcedMode} 
          onModeSwitch={handleOnScreenModeSwitch} 
        />
      }
    </FullScreenHeight>
  )}
</div>

  );
}

Review.propTypes = {
  isLoading: PropTypes.bool.isRequired,
  showReminding: PropTypes.bool.isRequired,
  firstListening: PropTypes.bool.isRequired,
  stage: PropTypes.string.isRequired,
  point: PropTypes.object.isRequired,
  pointTypes: PropTypes.object.isRequired,
  previousLevel: PropTypes.object,
  currentLevel: PropTypes.object,
  currentScore: PropTypes.number.isRequired,
  learningProgressPercent: PropTypes.number.isRequired,
  onExampleClick: PropTypes.func.isRequired,
  onActionButtonOnSkillClick: PropTypes.func.isRequired,
  onFirstListeningClick: PropTypes.func.isRequired,
  onAskingRemindButtonClick: PropTypes.func.isRequired,
  onAskingNextButtonClick: PropTypes.func.isRequired,
  onAssertingNoButtonClick: PropTypes.func.isRequired,
  onAssertingYesButtonClick: PropTypes.func.isRequired,
  onReinforcingFinish: PropTypes.func.isRequired,
  //feedbacks
  feedback: PropTypes.string.isRequired,  
  onFeedbackClose: PropTypes.func.isRequired,
  newLevel: PropTypes.object,
  actionId: PropTypes.number,
  overcomeFriends: PropTypes.array,
  numberOfRewardedLuckyStars: PropTypes.number,
  scoreChange: PropTypes.number,
  searchedKey: PropTypes.string,
  searchedExample: PropTypes.object,
  //onSearchedKeyChange: PropTypes.func.isRequired,
  forcedMode: PropTypes.string,
}

export{Review}
export default Review;