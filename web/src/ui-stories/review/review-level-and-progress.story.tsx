import React from 'react';
import {storiesOf} from '@storybook/react';

import {LevelAndProgress} from '../../ui/review/level-and-progress';
import {ReviewPageDecorator} from '../decorators/decorators.deco';

let props = {
  level: {position: 100},
  levelProgressPercent: 30,
  learningProgressPercent: 60,
}

storiesOf('Review.LevelAndProgress', module)
.addDecorator(story => ReviewPageDecorator(story))
.add('Level And Progress', () => ( 
  <LevelAndProgress {...props} />
));