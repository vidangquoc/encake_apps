import React from 'react';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';

import ReviewSkillSentenceDictate from '../../ui/review/review-skill-sentence-dictate';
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

storiesOf('Review.ReviewSkillSentenceDictate', module)
.addDecorator(story => ReviewPageDecorator(story))
.add('Asking', () => ( 
  <ReviewSkillSentenceDictate {...props} />
))
.add('Asking Reminding', () => ( 
  <ReviewSkillSentenceDictate {...props} showReminding={true} />
));
