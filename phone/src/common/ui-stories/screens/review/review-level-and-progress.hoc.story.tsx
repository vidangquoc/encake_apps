import React from 'react';
import { storiesOf } from '@storybook/react';
import {Level} from '../../logic/models';

import {LevelAndProgressHoc} from '../../ui/review/level-and-progress';
import {ReviewPageDecorator} from '../decorators/decorators.deco';

let props = {
  previousLevel: new Level({position: 9, highestScore: 100}),
  currentLevel: new Level({position: 10, highestScore: 200}),
  currentScore: 150,
  learningProgressPercent: 80,
}

let props2 = {
  previousLevel: null,
  currentLevel: new Level({position: 1, highestScore: 50}),
  currentScore: 30,
  learningProgressPercent: 90,
}

storiesOf('Review.LevelAndProgressHoc', module)
.addDecorator(story => ReviewPageDecorator(story))
.add('Default', () => ( 
  <LevelAndProgressHoc {...props} />
))
.add('Current Level is First Level', () => ( 
  <LevelAndProgressHoc {...props2} />
))
;