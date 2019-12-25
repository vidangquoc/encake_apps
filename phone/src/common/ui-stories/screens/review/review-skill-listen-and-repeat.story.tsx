import React from 'react';
import {storiesOf} from '../../StoriesOf';
import {action} from '@storybook/addon-actions';

import {ReviewSkillSentenceListenAndRepeat} from '../../../ui/screens/review/review-skill-listen-and-repeat';
import {ReviewPageDecorator} from '../../decorators/decorators.deco';

import point from '../../test-data/point.data';
const props = () => { 
  return {
    point: point,
    firstListening: false,
    showReminding: false,
    onExamplePress: action("Example Pressed"),
    onFirstListeningPress: action("First Listening Pressed"),
    onAssertingQuestionSet: action('Asserting Question Set'),
  }
}

storiesOf('Review.ReviewSkillSentenceListenAndRepeat', module)
.addDecorator(story => ReviewPageDecorator(story))

.add('Asking First Listening', () => {
  return (<ReviewSkillSentenceListenAndRepeat {...props()} stage='asking' firstListening={true} />)
})
.add('Asking Show Reminding', () => {
  return (<ReviewSkillSentenceListenAndRepeat {...props()} stage='asking' showReminding={true} />)
})
;
