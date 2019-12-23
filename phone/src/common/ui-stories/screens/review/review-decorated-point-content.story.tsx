import React from 'react';
import {storiesOf} from '../../StoriesOf';

import {DecoratedPointContent} from '../../../ui/screens/review/decorated-point-content';
import {ReviewPageDecorator} from '../../decorators/decorators.deco';

const splitContent = "in.stan.ta.neous..in.stan.ta.neous";

storiesOf('Review.DecoratedPointContent', module)
.addDecorator(story => ReviewPageDecorator(story))
.add('Default', () => ( 
  <DecoratedPointContent splitContent={splitContent} />
));