import React from 'react';
import {storiesOf} from '../../StoriesOf';
import {action} from '@storybook/addon-actions';

import {ReviewSkillReverseInterpret} from '../../../ui/screens/review/review-skill-reverse-interpret';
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
};

storiesOf('Review.ReviewSkillReverseInterpret', module)
.addDecorator(story => ReviewPageDecorator(story))
.add('Asking', () => ( 
  <ReviewSkillReverseInterpret {...props()} stage='asking' />
)).add('Asking Reminding', () => ( 
  <ReviewSkillReverseInterpret {...props()} stage='asking' showReminding={true} />
)).add('Asserting', () => ( 
  <ReviewSkillReverseInterpret {...props()} stage='asserting' />
)).add('Asking Show Example', () => ( 
  <ReviewSkillReverseInterpret {...props()} stage='asserting' showExample={true} />
));
