import React from 'react';
import { storiesOf } from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {LoggedLayoutDecorator, AnonymousLayoutDecorator} from '../decorators/decorators.deco';
import {PointForm} from '../../common/ui/screens/add-point/point-form';
import {interpret} from '../test-data/point.data';

const initProps = () => {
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
    onChange: (point) => {console.log(point)},
  }
};

storiesOf('Screens.PointForm', module)
.addDecorator(LoggedLayoutDecorator)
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