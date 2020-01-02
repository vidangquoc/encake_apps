import React from 'react';
import {storiesOf} from '../StoriesOf';
import {action} from '@storybook/addon-actions';
import {RadioButtons} from '../../ui/common/app-radio-buttons';
import {AppRootDecorator} from '../decorators/decorators.deco';

const props = () => {
  return {
    options: [
      {
        title: "Option 1",
        value: 1,
      },
      {
        title: "Option 2",
        value: 2
      },
      {
        title: "Option 3",
        value: 3
      },
      {
        title: "Option 4",
        value: 4
      }
    ],
    selectedValue: 3,
    onChange: action('Change')
  }
}

storiesOf('Common.RadioButtons', module)
.addDecorator(story => AppRootDecorator(story))
.add('Selected', () => {
  return <RadioButtons {...props()} /> 
})

