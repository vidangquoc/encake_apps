import React from 'react';
import {storiesOf} from '../../StoriesOf';

import big from '../../test-data/images/big_lovely_boy.jpg';
import medium from '../../test-data/images/medium_lovely_boy.jpg';
import small from '../../test-data/images/small_lovely_boy.jpg';

import {IllustratingImageShower} from '../../../ui/screens/review/illustrating-image-slider/illustrating-image-shower';
import {ReviewPageDecorator} from '../../decorators/decorators.deco';

storiesOf('Review.IllustratingImageShower', module)
.addDecorator(story => ReviewPageDecorator(story))
.add('Default', () => ( 
  <IllustratingImageShower illustratingImages = {{small: small, medium: medium, big: big}}  />
));