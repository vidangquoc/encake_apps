import React from 'react';
import { storiesOf } from '@storybook/react';
import { action } from '@storybook/addon-actions';


import PaddingDecorator from '../decorators/padding.deco';
import TrackedButton from '../../ui/common/tracked-button';

function  initProps(params) {
  return {
    trackedAction: 'An action',
    trackedData: {id: 1, message: 'A test message'},
    onClick: action('Trackable clicked'),
    showLoading: false,
  }
}

storiesOf('Common', module)
.addDecorator(story => PaddingDecorator(story))
.add('Tracked Button', () => {
  var props = initProps();
  return <TrackedButton {...props} >I'm tracked!</TrackedButton>
})
.add('Tracked Button Loading', () => {
  var props = initProps();
  props.showSpinner = true;
  return <TrackedButton {...props} >I'm tracked!</TrackedButton>
})
.add('Tracked Button Progress', () => {
  var props = initProps();
  props.showProgress = true;
  return <TrackedButton {...props} >I'm tracked!</TrackedButton>
})
