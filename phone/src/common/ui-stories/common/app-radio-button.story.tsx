import React from 'react';
import {storiesOf} from '../StoriesOf';
import {action} from '@storybook/addon-actions';
import {RadioButton} from '../../ui/common/app-radio-button';
import {AppRootDecorator} from '../decorators/decorators.deco';

const props = () => {
  return {
    selected: false,
    title: "The Title",
    onPress: action("Pressed")
  }
}

storiesOf('Common.RadioButton', module)
.addDecorator(story => AppRootDecorator(story))
.add('Selected', () => {
  return <RadioButton {...props()} selected={true} /> 
})
.add('Not Selected', () => {
  return <RadioButton {...props()} selected={false} /> 
})
.add('With Title', () => {
  return <RadioButton {...props()} title="I am the title" /> 
})