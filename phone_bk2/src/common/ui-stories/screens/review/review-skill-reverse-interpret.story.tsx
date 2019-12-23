import React from 'react';
import { storiesOf } from '@storybook/react';
import { action } from '@storybook/addon-actions';

import ReviewSkillReverseInterpret from '../../ui/review/review-skill-reverse-interpret';
import {ReviewPageDecorator} from '../decorators/decorators.deco';

import point from '../test-data/point.data';
import pointTypes from '../test-data/point-types.data';
let props = {
  stage: 'asking',
  showExample: false,
  showReminding: false,
  point: point,
  pointTypes: pointTypes,
  onExampleClick: action('Example Clicked'),
  onAssertingQuestionSet: action('Asserting Question Set')
};

storiesOf('Review.ReviewSkillReverseInterpret', module)
.addDecorator(story => ReviewPageDecorator(story))
.add('Asking', () => ( 
  <ReviewSkillReverseInterpret {...props} />
)).add('Asking Reminding', () => ( 
  <ReviewSkillReverseInterpret {...props} showReminding={true} />
)).add('Asserting', () => ( 
  <ReviewSkillReverseInterpret {...props} stage='asserting' />
)).add('Asking Show Example', () => ( 
  <ReviewSkillReverseInterpret {...props} stage='asserting' showExample={true} />
));
