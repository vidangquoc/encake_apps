import React from 'react';
import {storiesOf} from '../../StoriesOf';
import {action} from '@storybook/addon-actions';
import {Level} from '../../../models/level';
import {ReviewScreen} from '../../../ui/screens/review/review.screen';
import {LoggedLayoutDecorator} from '../../decorators/decorators.deco';
import point from '../../test-data/point.data';
import pointTypes from '../../test-data/point-types.data';

const props = () => {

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
    previousLevel: Object.assign(new Level(), {position: 1, highestScore: 50}),
    currentLevel: Object.assign(new Level(), {position: 2, highestScore: 100}),
    currentScore: 75,
    //for review mode
    mode: 'review',
    forceMode: 'none',
    onModeSwitch: action("Mode Switch"),
    numberOfTotalPoints: 15000,
    numberOfDuePoints: 200,
    //feedbacks
    feedback: 'none',
    onFeedbackClose: action('Feedback close'),
    newLevel: Object.assign(new Level(), {position: 3, highestScore: 150}),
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

storiesOf('Review.ReviewScreen', module)
.addDecorator(LoggedLayoutDecorator)
.add('Default', () => <ReviewScreen {...props()} />)
.add('Feedback', () => <ReviewScreen {...props()} feedback='new-level' newLevel={ Object.assign(new Level(), {position: 2}) } />);
