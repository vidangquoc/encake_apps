import React from 'react';
import {storiesOf} from '@storybook/react';
import {LoggedLayoutDecorator} from './decorators/decorators.deco';
import {EditPoint} from '../ui/';
import {interpret} from './test-data/point.data';

let initProps = () => {
  return {
    point: interpret,
    errorMessages: {},
    successMessage: '',
    pointTypes: {
      n: 'Danh Tu',
      v: 'Dong Tu',
      adj: 'Tinh Tu',
    },
    isReady:true,
    isSubmitting: false,
  }
};

storiesOf('EditPoint', module)
.addDecorator(story => LoggedLayoutDecorator(story))
.add('Default', () => {
  return <EditPoint {...initProps()} />
})
.add('With Errors', () => {
  const errorMessages = {
    content: 'Hay nhap noi dung',
    pointType: 'Hay chon tu loai',
    meaning: 'Hay nhap nghia tieng Viet',
    mainExampleContent: 'Hay nhap vi du',
    mainExampleMeaning: 'Hay nhap nghia vi du',
  }
  return <EditPoint {...initProps()} point={{}} errorMessages={errorMessages} />
})
.add('Loading', () => {
  return <EditPoint {...initProps()} isReady={false} />
})
.add('Submitting', () => {
  return <EditPoint {...initProps()} isSubmitting={true} />
})