import React from 'react';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {LoggedLayoutDecorator} from '../decorators/decorators.deco';
import {AddPointScreen} from '../../common/ui/screens/add-point/add-point.screen';
import {Point} from '../../common/models/point';

const props = {
  point: new Point(),
  errorMessages: {},
  successMessage: '',
  pointTypes: {
    n: 'Danh Tu',
    v: 'Dong Tu',
    adj: 'Tinh Tu',
  },
  isReady:true,
  isSubmitting: false,
  onSubmit: action('Submit')
}

storiesOf('Screens.AddPoint', module)
.addDecorator(story => LoggedLayoutDecorator(story))
.add('Default', () => {
  return <AddPointScreen {...props} />
})
.add('With Errors', () => {
  const errorMessages = {
    content: 'Hay nhap noi dung',
    pointType: 'Hay chon tu loai',
    meaning: 'Hay nhap nghia tieng Viet',
    'mainExample.content': 'Hay nhap vi du',
    'mainExample.meaning': 'Hay nhap nghia vi du',
  }
  return <AddPointScreen {...props} errorMessages={errorMessages} />
})
.add('Loading', () => {
  return <AddPointScreen {...props} isReady={false} />
})
.add('Submitting', () => {
  return <AddPointScreen {...props} isSubmitting={true} />
})