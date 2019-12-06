import React from 'react';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {AppPicker} from '../../common/ui/common/app-picker';
import {AppRootDecorator} from '../decorators/decorators.deco';

const defaultProps = {
  label: 'The Label',
  selectedValue: 'b',
  errorMessage: '',
  options: {
    a: 'A',
    b: 'B'
  },
  onValueChange: action('Value Change')
}

storiesOf('Common.AppPicker', module)
.addDecorator(story => AppRootDecorator(story))
.add('Default', () => {
  return <AppPicker {...defaultProps} /> 
})
.add('Error Message', () => {
  return <AppPicker {...defaultProps} errorMessage={"Please Select An Option"} /> 
})
