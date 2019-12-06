import React from 'react';
import { storiesOf } from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {LoggedLayoutDecorator} from '../decorators/decorators.deco';
import {PointForm} from '../../common/ui/screens/add-point/point-form';
import {interpret} from '../test-data/point.data';
import {Point} from '../../common/models/point';

const initProps = () => {
  return {
    point: {} as Point,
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
    onChange: action('Change'),
  }
};

storiesOf('Screens.PointForm', module)
.addDecorator(LoggedLayoutDecorator)
.add('Empty Point', () => {
  return <PointForm {...initProps()} point={{} as Point} />
})
.add('With Errors', () => {
  const errorMessages = {
    content: 'Hay nhap noi dung',
    pointType: 'Hay chon tu loai',
    meaning: 'Hay nhap nghia tieng Viet',
    'mainExample.content': 'Hay nhap vi',
    'mainExample.meaning': 'Hay nhap nghia vi du',
  }
  return <PointForm {...initProps()} errorMessages={errorMessages} />
})
.add('With Point', () => {
  return <PointForm {...initProps()} point={interpret} />
})