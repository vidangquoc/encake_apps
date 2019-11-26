import React from 'react';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';

import point from '../test-data/point.data';
import PointExample from '../../ui/review/point-example';
import {ReviewPageDecorator} from '../decorators/decorators.deco';

storiesOf('Review.PointExample', module)
.addDecorator(story => ReviewPageDecorator(story))
.add('Default', () => ( 
  <PointExample point={point} onExampleClick={action('Example Click')} />
));