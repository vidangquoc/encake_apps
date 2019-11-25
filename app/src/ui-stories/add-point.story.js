import React from 'react';
import {storiesOf} from '@storybook/react';
import {LoggedLayoutDecorator} from './decorators/decorators.deco';
import {AddPoint} from '../ui/';

let createProps = () => {
  return {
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

storiesOf('AddPoint', module)
.addDecorator(story => LoggedLayoutDecorator(story))
.add('Default', () => {
  return <AddPoint {...createProps()} />
})
.add('With Errors', () => {
  const errorMessages = {
    content: 'Hay nhap noi dung',
    pointType: 'Hay chon tu loai',
    meaning: 'Hay nhap nghia tieng Viet',
    mainExampleContent: 'Hay nhap vi du',
    mainExampleMeaning: 'Hay nhap nghia vi du',
  }
  return <AddPoint {...createProps()} errorMessages={errorMessages} />
})
.add('Loading', () => {
  return <AddPoint {...createProps()} isReady={false} />
})
.add('Submitting', () => {
  return <AddPoint {...createProps()} isSubmitting={true} />
})