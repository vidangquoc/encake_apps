import React from 'react';
import {storiesOf} from '../../StoriesOf';

import big from '../../test-data/images/big_lovely_boy.jpg';
import medium from '../../test-data/images/medium_lovely_boy.jpg';
import small from '../../test-data/images/small_lovely_boy.jpg';

import {IllustratingImage} from '../../../ui/screens/review/illustrating-image-shower/illustrating-image';
import {ReviewPageDecorator} from '../../decorators/decorators.deco';

storiesOf('Review.IllustratingImage', module)
.addDecorator(story => ReviewPageDecorator(story))
.add('Default', () => ( 
  <IllustratingImage small={small} big={big} medium={medium} />
));