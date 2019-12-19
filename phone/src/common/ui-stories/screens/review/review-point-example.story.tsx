import React from 'react';
import {storiesOf} from '../../StoriesOf';
import {action} from '@storybook/addon-actions';

import point from '../../test-data/point.data';
import {PointExample} from '../../../ui/screens/review/point-example';
import {ReviewPageDecorator} from '../../decorators/decorators.deco';

storiesOf('Review.PointExample', module)
.addDecorator(story => ReviewPageDecorator(story))
.add('Default', () => ( 
  <PointExample point={point} onExamplePress={action('Example Click')} />
));