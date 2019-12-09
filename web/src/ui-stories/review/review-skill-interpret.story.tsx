import React from 'react';
import { storiesOf } from '@storybook/react';
import { action } from '@storybook/addon-actions';

import ReviewSkillInterpret from '../../ui/review/review-skill-interpret';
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
}

storiesOf('Review.ReviewSkillInterpret', module)
.addDecorator(story => ReviewPageDecorator(story))
.add('Asking', () => ( 
  <ReviewSkillInterpret {...props} />
)).add('Asking Reminding', () => ( 
  <ReviewSkillInterpret {...props} showReminding={true} />
)).add('Asserting', () => ( 
  <ReviewSkillInterpret {...props} stage='asserting' />
)).add('Asserting Show Example', () => ( 
  <ReviewSkillInterpret {...props} stage='asserting' showExample={true} />
)).add('Reinforcing', () => ( 
  <ReviewSkillInterpret {...props} stage='reinforcing' />
));
