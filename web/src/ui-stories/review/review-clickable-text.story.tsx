import React from 'react';
import { storiesOf } from '@storybook/react';
import { action } from '@storybook/addon-actions';

import ClickableText from '../../ui/review/clickable-text';
import {ReviewPageDecorator} from '../decorators/decorators.deco';

let props = {
  text: "This text is clickable",
  onTextClick: action('Text is clicked'),
} 

storiesOf('Review.ClickableText', module)
.addDecorator(story => ReviewPageDecorator(story))
.add('Default', () => ( 
  <ClickableText {...props} />
));