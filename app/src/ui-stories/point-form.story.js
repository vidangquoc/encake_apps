import React from 'react';
import { storiesOf } from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {AppColLoggedLayoutDecorator} from './decorators/decorators.deco';
import {PointForm} from '../ui';
import {interpret} from './test-data/point.data';

let initProps = () => {
  return {
    point: {},
    errorMessages: {},
    successMessage: '',
    pointTypes: {
      n: 'Danh Tu',
      v: 'Dong Tu',
      adj: 'Tinh Tu',
    },
    isEditing: false,
    isReady:true,
    reset: false,
    onSubmit: action('submit'),
    onInputChange: action('input change')
  }
};

storiesOf('PointForm', module)
.addDecorator(story => AppColLoggedLayoutDecorator(story))
.add('Empty Point', () => {
  return <PointForm {...initProps()} point={{}} />
})
.add('With Errors', () => {
  const errorMessages = {
    content: 'Hay nhap noi dung',
    pointType: 'Hay chon tu loai',
    meaning: 'Hay nhap nghia tieng Viet',
    mainExampleContent: 'Hay nhap vi du',
    mainExampleMeaning: 'Hay nhap nghia vi du',
  }
  return <PointForm {...initProps()} errorMessages={errorMessages} />
})
.add('With Point', () => {
  return <PointForm {...initProps()} point={interpret} />
})