import React from 'react';
import { storiesOf } from '../../StoriesOf';
import {Level} from '../../../models/level';

import {LevelAndProgressHoc} from '../../../ui/screens/review/level-and-progress.hoc';
import {ReviewPageDecorator} from '../../decorators/decorators.deco';

let props = {
  previousLevel: Object.assign(new Level(), {position: 9, highestScore: 100}),
  currentLevel: Object.assign(new Level(), {position: 10, highestScore: 200}),
  currentScore: 150,
  learningProgressPercent: 80,
}

let props2 = {
  previousLevel: null,
  currentLevel: Object.assign(new Level(), {position: 1, highestScore: 50}),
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