import React, {useState, Fragment} from 'react';
import {ReviewPane} from './review-pane';
import {BottomButtons} from './bottom-buttons';
import {LevelAndProgressHoc} from './level-and-progress.hoc';
import {FeedbackNewLevel} from './feedback-new-level';
import {FeedbackOpportunityHoc} from './feedback-opportunity.hoc';
import {FeedbackFriendTeaserHoc} from './feedback-friend-teaser.hoc';
import {FeedbackNotifications} from './feedback-notifications';
import {FeedbackPointSearchHoc} from './feedback-point-search.hoc';
import {FeedbackNoMorePoints} from './feedback-no-more-points';
import {AppLoader} from '../../common/app-loader';
import {ReviewMode} from './review-mode';
import {utilService} from '../../../services/util.service';
import {functionCallerService as functionCaller} from '../../../services/function-caller.service';
import {ReviewStage} from './review-stage';
import {Point} from '../../../models/point';
import {Level} from '../../../models/level';
import {Opportunity} from '../../../models/opportunity';
import {View, StyleSheet} from 'react-native';
import {Colors} from '../../styles/colors';

type ReviewFeedback = 'new-level' | 'opportunity' | 'overcome-friends' | 'notifications' | 'point-search' | 'no-more-points' | 'none';

interface ReviewScreenProps{
  isLoading: boolean;
  //Review
  mode: string;
  showReminding: boolean;
  firstListening: boolean;
  stage: ReviewStage;
  point: Point;
  pointTypes: any;
  previousLevel: Level;
  currentLevel: Level;
  currentScore: number;
  learningProgressPercent: number;
  forcedMode: string;
  numberOfDuePoints: number;
  numberOfTotalPoints: number;
  onModeSwitch: ({mode: string}) => void;
  onExamplePress: ({word: string}) => void;
  onActionButtonOnSkillPress: ({action: string}) => void;
  onFirstListeningPress: () => void;
  onAskingRemindButtonPress: () => void;
  onAskingNextButtonPress: () => void;
  onAssertingNoButtonPress: () => void;
  onAssertingYesButtonPress: () => void;
  onReinforcingFinish: () => void;
  //feedbacks
  feedback: ReviewFeedback;
  newLevel: Level;
  actionId: number;
  overcomeFriends: string[];
  numberOfRewardedLuckyStars: number;
  scoreChange: number;
  searchedKey: string;
  opportunity: Opportunity;
  onFeedbackClose: () => void;
  //searchedExample: PropTypes.object,
}

export const ReviewScreen: React.FC<ReviewScreenProps> = (props) => {
  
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

  function handleExamplePress(clickedWord){
    call('example-click', props.onExamplePress, {word: clickedWord})
  }

  function handleOnScreenActionButtonOnSkillPress(action){
    call('on-screen-action-button-on-skill-click', props.onActionButtonOnSkillPress, {action})
  }

  function handleActionButtonOnSkillPress(action: string){
    call('action-button-on-skill-click', props.onActionButtonOnSkillPress, {action})
  }

  function handleFirstListeningOnScreenPress(){
    call('start-listen-on-screen-button-click', props.onFirstListeningPress)
  }
  
  function handleAskingRemindButtonPress(){
    call('asking-remind-button-click', props.onAskingRemindButtonPress)
  }

  function handleAskingNextButtonPress(){
    call('asking-remind-button-click', props.onAskingNextButtonPress)
  }

  function handleAssertingNoButtonPress(){
    call('asserting-no-button-click', props.onAssertingNoButtonPress)
  }

  function handleAssertingYesButtonPress(){
    call('asserting-yes-button-click', props.onAssertingYesButtonPress)
  }

  function handleReinforcingFinish(){
    call('reinforcing-finish', props.onReinforcingFinish)
  }

  function handleFirstListeningPress(){
    call('start-listen-button-click', props.onFirstListeningPress)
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
      
<Fragment>
  {feedback === 'none' ? (
    <View style={style.review}>
      <View style={style.reviewTop}>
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
      </View>
      <View style={style.reviewMiddle}>
          <ReviewPane 
            stage={props.stage} 
            showExample={props.showReminding} 
            showReminding={props.showReminding}
            firstListening={props.firstListening}
            point={props.point}
            pointTypes={props.pointTypes}
            onExamplePress={handleExamplePress}
            onActionButtonOnSkillPress={handleOnScreenActionButtonOnSkillPress}
            onFirstListeningPress={handleFirstListeningOnScreenPress}
            onAssertingQuestionSet={handleAssertingQuestionSet}
          />
      </View>
      <View style={style.reviewBottom}>
        <BottomButtons 
          point={props.point}
          stage={props.stage}
          firstListening={props.firstListening}
          showReminding={props.showReminding}
          assertingQuestion={assertingQuestion}
          onActionButtonOnSkillPress={handleActionButtonOnSkillPress}
          onAskingRemindButtonPress={handleAskingRemindButtonPress}
          onAskingNextButtonPress={handleAskingNextButtonPress}
          onAssertingNoButtonPress={handleAssertingNoButtonPress}
          onAssertingYesButtonPress={handleAssertingYesButtonPress}
          onReinforcingFinish={handleReinforcingFinish}
          onFirstListeningPress={handleFirstListeningPress}
        />
      </View>      
    </View>
  ) 
  : 
  (
    <View style={style.feedback}>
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
          initialSearchedKey={props.searchedKey} 
          //onSearchedKeyChange={props.onSearchedKeyChange} 
          //searchedExample={props.searchedExample} 
          onFeedbackClose={handleFeedbackClose} 
        />
      }
      {feedback === 'no-more-points' &&
        <FeedbackNoMorePoints 
          forMode={props.forcedMode} 
          onModeSwitch={handleOnScreenModeSwitch}
          onFeedbackClose={handleFeedbackClose}
        />
      }
    </View>
  )}
</Fragment>

  );
}

const style = StyleSheet.create({
  review: {
    padding: 3,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    flex: 1,
    //borderColor: 'red',
    //borderWidth: 2
  },
  reviewTop: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  reviewMiddle: {
    flex: 1,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    //borderColor: 'red',
    //borderWidth: 1,
  },
  reviewBottom: {
    paddingTop: 10
    //width: '100%',
    //position: 'absolute',
    //bottom: 0,
    //backgroundColor: Colors.light,
  },
  feedback: {
    flex: 1,
  }
})