import React from 'react';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
//import { linkTo } from '@storybook/addon-links';

import {OnScreenActionButtonsOnSkill} from '../../ui/review/on-screen-action-buttons-on-skill';
import {ReviewPageDecorator} from '../decorators/decorators.deco';
//import point from '../test-data/point.data';

let props = {
  activeButtons: {
    'edit': true,
    'viewExample': true,
    'searchImage': true,
    'viewLesson': true,
    'unmaster': true,
    'master': true,
    'playSound': true
  },
  onActionButtonOnSkillClick: action("Clicked!"),
}

storiesOf('Review.OnScreenActionButtonsOnSkill', module)
.addDecorator(story => ReviewPageDecorator(story))
.add('Default', () => ( 
  <OnScreenActionButtonsOnSkill {...props} />
))