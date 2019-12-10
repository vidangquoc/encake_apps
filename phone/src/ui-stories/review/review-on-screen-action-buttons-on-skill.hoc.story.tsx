import React from 'react';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';

import {OnScreenActionButtonsOnSkillHoc} from '../../ui/review/on-screen-action-buttons-on-skill';
import {ReviewPageDecorator} from '../decorators/decorators.deco';
import {interpret as point} from '../test-data/point.data';

let props = {
  stage: 'asking',
  point: point,
  open: true,
  onActionButtonOnSkillClick: action("Action button on skill clicked!"),
}

storiesOf('Review.OnScreenActionButtonsOnSkillHoc', module)
.addDecorator(story => ReviewPageDecorator(story))
.add('Default', () => ( 
  <OnScreenActionButtonsOnSkillHoc {...props} />
))