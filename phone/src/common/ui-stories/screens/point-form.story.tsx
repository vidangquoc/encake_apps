import React from 'react';
import {storiesOf} from '../StoriesOf';
import {action} from '@storybook/addon-actions';
import {LoggedLayoutDecorator} from '../decorators/decorators.deco';
import {PointForm} from '../../ui/screens/add-point/point-form';
import {interpret} from '../test-data/point.data';
import {Point} from '../../models/point';

const props = {
  mode: 'add',
  point: {} as Point,
  errorMessages: {},
  successMessage: '',
  isSubmitting: false,
  pointTypes: {
    n: 'Danh Tu',
    v: 'Dong Tu',
    adj: 'Tinh Tu',
  },
  isReady:true,
  onSubmit: action('Submit')
};

storiesOf('Screens.PointForm', module)
.addDecorator(LoggedLayoutDecorator)
.add('Add Point', () => {
  return <PointForm {...props} point={{} as Point} />
})
.add('With Errors', () => {
  const errorMessages = {
    content: 'Hay nhap noi dung',
    pointType: 'Hay chon tu loai',
    meaning: 'Hay nhap nghia tieng Viet',
    'mainExample.content': 'Hay nhap vi',
    'mainExample.meaning': 'Hay nhap nghia vi du',
  }
  return <PointForm {...props} errorMessages={errorMessages} />
})
.add('Edit Point', () => {
  return <PointForm {...props} point={interpret} mode='edit' />
})
.add('Not Ready', () => {
  return <PointForm {...props} point={interpret} isReady={false} />
})
.add('Submitting', () => {
  return <PointForm {...props} point={interpret} isSubmitting={true} />
})