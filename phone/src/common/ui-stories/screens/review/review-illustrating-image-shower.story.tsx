import React from 'react';
import {storiesOf} from '../../StoriesOf';

import images from '../../test-data/point-illustrating-images.data';
import {IllustratingImageShower} from '../../../ui/screens/review/illustrating-image-shower/illustrating-image-shower';
import {ReviewPageDecorator} from '../../decorators/decorators.deco';

storiesOf('Review.IllustratingImageShower', module)
.addDecorator(story => ReviewPageDecorator(story))
.add('Default', () => ( 
  <IllustratingImageShower images={images} />
));