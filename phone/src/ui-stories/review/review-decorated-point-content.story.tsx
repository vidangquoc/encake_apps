import React from 'react';
import { storiesOf } from '@storybook/react';

import DecoratedPointContent from '../../ui/review/decorated-point-content';
import {ReviewPageDecorator} from '../decorators/decorators.deco';

let point_content = "in.stan..ta.neous";

storiesOf('Review.DecoratedPointContent', module)
.addDecorator(story => ReviewPageDecorator(story))
.add('Default', () => ( 
  <DecoratedPointContent pointContent={point_content} />
));