import React from 'react';
import {storiesOf} from '../../StoriesOf';
import {action} from '@storybook/addon-actions';

import {PressableText} from '../../../ui/screens/review/pressable-text';
import {ReviewPageDecorator} from '../../decorators/decorators.deco';

const props = () => {
  return{
    text: "This text is pressable",
    onWordPress: action('Text is pressed'),
  } 
}

storiesOf('Review.PressableText', module)
.addDecorator(story => ReviewPageDecorator(story))
.add('Default', () => ( 
  <PressableText {...props()} />
));