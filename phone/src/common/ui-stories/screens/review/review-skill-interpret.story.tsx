import React from 'react';
import {storiesOf} from '../../StoriesOf';
import {action} from '@storybook/addon-actions';

import {ReviewSkillInterpret} from '../../../ui/screens/review/review-skill-interpret';
import {ReviewPageDecorator} from '../../decorators/decorators.deco';

import point from '../../test-data/point.data';
import pointTypes from '../../test-data/point-types.data';

const props = () => { 
  return {
    showExample: false,
    showReminding: false,
    point: point,
    pointTypes: pointTypes,
    onExamplePress: action('Example Clicked'),
    onAssertingQuestionSet: action('Asserting Question Set')
  }
}

storiesOf('Review.ReviewSkillInterpret', module)
.addDecorator(story => ReviewPageDecorator(story))
.add('Asking', () => ( 
  <ReviewSkillInterpret stage='asking' {...props()} />
)).add('Asking Reminding', () => ( 
  <ReviewSkillInterpret stage='asking' {...props()} showReminding={true} />
)).add('Asserting', () => ( 
  <ReviewSkillInterpret stage='asserting' {...props()}  />
)).add('Asserting Show Example', () => ( 
  <ReviewSkillInterpret stage='asserting' {...props()}  showExample={true} />
)).add('Reinforcing', () => ( 
  <ReviewSkillInterpret stage='reinforcing' {...props()}  />
));
