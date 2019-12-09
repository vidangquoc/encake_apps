import React from 'react';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {Level} from '../../logic';
import {Review} from '../../ui/review/review';
import {LoggedLayoutDecorator} from '../decorators/decorators.deco';
import point from '../test-data/point.data';
import pointTypes from '../test-data/point-types.data';

function createProps(){

  return {
    isLoading: false,
    point: point,
    pointTypes: pointTypes,
    stage: 'asserting',
    showReminding: false,
    showExample: false,
    firstListening: false,
    assertingQuestion: 'Bạn đoán đúng không?',
    learningProgressPercent: 70,
    onRemindButtonClicked: action("Remind Clicked") ,
    onAssertingQuestionSet: action('Asserting Question Set'),
    onAssertingNoButtonClick: action("Asserting No click"),
    onActionButtonOnSkillClick: action('Acction Button on Skill click'),
    onFirstListeningClick: action('First Listening Click'),
    onAskingRemindButtonClick: action('Asking Remind Button Click'),
    onAskingNextButtonClick: action('Asking Next Button Click'),
    onAssertingYesButtonClick: action('Asserting Yes Button Click'),
    onReinforcingFinish: action('Reinforcing Finish Click'),
    onExampleClick: action("Example click"),
    //for level
    previousLevel: new Level({position: 1, highestScore: 50}),
    currentLevel: new Level({position: 2, highestScore: 100}),
    currentScore: 75,
    //for review mode
    mode: 'review',
    onModeSwitch: action("Mode Switch"),
    numberOfTotalPoints: 15000,
    numberOfDuePoints: 200,
    //feedbacks
    feedback: 'none',
    onFeedbackClose: action('Feedback close'),
    newLevel: new Level({position: 3, highestScore: 150}),
    //opportunity: this.state.opportunity,
    //actionId: this.state.actionId,
    //overcomeFriends: this.state.overcomeFriends,
    //numberOfRewardedLuckyStars: this.state.numberOfRewardedLuckyStars,
    //scoreChange: this.state.scoreChange,
    //searchedKey: this.state.searchedKey,
    //searchedExample: this.state.searchedExample,
    //onSearchedKeyChange: this.updateSearchedKey,
    //forcedMode: this.state.forcedMode || 'none',
  }
}

storiesOf('Review.Review', module)
.addDecorator(LoggedLayoutDecorator)
.add('Default', () => <Review {...createProps()} />)
.add('Feedback', () => <Review {...createProps()} feedback='new-level' newLevel={ new Level({position: 2}) } />);
