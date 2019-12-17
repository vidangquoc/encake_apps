import React from 'react';
import {storiesOf} from '../../StoriesOf';
import {action} from '@storybook/addon-actions';

import {ActionButtonsOnSkillOnScreen} from '../../../ui/screens/review/action-buttons-on-skill-on-screen';
import {ReviewPageDecorator} from '../../decorators/decorators.deco';

const props = {
  activeButtons: {
    'edit': true,
    'viewExample': true,
    'searchImage': true,
    'viewLesson': true,
    'unmaster': true,
    'master': true,
    'playSound': true
  },
  onActionButtonOnSkillPress: action("Pressed"),
}

storiesOf('Review.ActionButtonsOnSkillOnScreen', module)
.addDecorator(story => ReviewPageDecorator(story))
.add('Default', () => ( 
  <ActionButtonsOnSkillOnScreen {...props} />
))