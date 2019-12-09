import React from 'react';
import {storiesOf} from '@storybook/react';

import images from '../test-data/point-illustrating-images.data';
import IllustratingImageShower from '../../ui/review/illustrating-image-shower';
import {ReviewPageDecorator} from '../decorators/decorators.deco';

storiesOf('Review.IllustratingImageShower', module)
.addDecorator(story => ReviewPageDecorator(story))
.add('Default', () => ( 
  <IllustratingImageShower images={images} />
));