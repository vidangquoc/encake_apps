import React from 'react';
import {storiesOf} from '../../StoriesOf';

import {LevelAndProgress} from '../../../ui/screens/review/level-and-progress';
import {ReviewPageDecorator} from '../../decorators/decorators.deco';

const props = {
  level: {position: 100, highestScore: 300},
  levelProgressPercent: 30,
  learningProgressPercent: 60,
}

storiesOf('Review.LevelAndProgress', module)
.addDecorator(story => ReviewPageDecorator(story))
.add('Level And Progress', () => ( 
  <LevelAndProgress {...props} />
));