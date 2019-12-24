import React from 'react';
import {storiesOf} from '../../StoriesOf';

import images from '../../test-data/point-illustrating-images.data';
import {IllustratingImageSlider} from '../../../ui/screens/review/illustrating-image-slider/illustrating-image-slider';
import {ReviewPageDecorator} from '../../decorators/decorators.deco';

storiesOf('Review.IllustratingImageSlider', module)
.addDecorator(story => ReviewPageDecorator(story))
.add('Default', () => ( 
  <IllustratingImageSlider images={images} />
));