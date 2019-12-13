import React from 'react';
import {storiesOf} from '../StoriesOf';
import {AppLoader} from '../../common/ui/common/app-loader';
import {AppSearchBar} from '../../common/ui/common/app-search-bar';
import { action } from '@storybook/addon-actions';
import {AppRootDecorator} from '../decorators/decorators.deco';

const props = {
  placeholder: 'Please enter text',
  value: 'The value',
  onTextChange: action('Text Change'),
}

storiesOf('Common.AppSearchBar', module)
.addDecorator(story => AppRootDecorator(story))
.add('Default', () => {
  return <AppSearchBar {...props} /> 
})
