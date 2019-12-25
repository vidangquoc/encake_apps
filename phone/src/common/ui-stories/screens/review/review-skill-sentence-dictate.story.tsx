import React from 'react';
import {storiesOf} from '../../StoriesOf';
import {action} from '@storybook/addon-actions';

import {ReviewSkillSentenceDictate} from '../../../ui/screens/review/review-skill-sentence-dictate';
import {ReviewPageDecorator} from '../../decorators/decorators.deco';

import point from '../../test-data/point.data';
import pointTypes from '../../test-data/point-types.data';

const props = () => {
  return {
    showExample: false,
    showReminding: false,
    point: point,
    pointTypes: pointTypes,
    onExamplePress: action('Example Pressed'),
    onAssertingQuestionSet: action('Asserting Question Set')
  }
}

storiesOf('Review.ReviewSkillSentenceDictate', module)
.addDecorator(story => ReviewPageDecorator(story))
.add('Asking', () => ( 
  <ReviewSkillSentenceDictate {...props()} stage='asking' />
))
.add('Asking Reminding', () => ( 
  <ReviewSkillSentenceDictate {...props()} stage='asking' showReminding={true} />
));
