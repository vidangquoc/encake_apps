import React from 'react';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';

import ReviewSkillListenAndRepeat from '../../ui/review/review-skill-listen-and-repeat';
import {ReviewPageDecorator} from '../decorators/decorators.deco';

import point from '../test-data/point.data';
let props = {
  stage: 'asking',
  point: point,
  firstListening: false,
  onExampleClick: action("Example Click"),
  onFirstListeningClick: action("First Listening Click"),
  trackedData: {id: 1, something: "This is something"},
  onAssertingQuestionSet: action('Asserting Question Set'),
}

storiesOf('Review.ReviewSkillListenAndRepeat', module)
.addDecorator(story => ReviewPageDecorator(story))

.add('Asking First Listening', () => {
  props.stage = 'asking';
  props.showReminding = false;
  props.firstListening = true;
  return (<ReviewSkillListenAndRepeat {...props} />)
})
.add('Asking Show Reminding', () => {
  props.stage = 'asking';
  props.showReminding = true;
  return (<ReviewSkillListenAndRepeat {...props} />)
})
;
