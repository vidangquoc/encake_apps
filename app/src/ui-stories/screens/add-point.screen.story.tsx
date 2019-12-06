import React from 'react';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {LoggedLayoutDecorator} from '../decorators/decorators.deco';
import {AddPoint} from '../../common/ui/screens/add-point/add-point.screen';

const props = {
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
  return <AddPoint {...props} />
})
.add('With Errors', () => {
  const errorMessages = {
    content: 'Hay nhap noi dung',
    pointType: 'Hay chon tu loai',
    meaning: 'Hay nhap nghia tieng Viet',
    mainExampleContent: 'Hay nhap vi du',
    mainExampleMeaning: 'Hay nhap nghia vi du',
  }
  return <AddPoint {...props} errorMessages={errorMessages} />
})
.add('Loading', () => {
  return <AddPoint {...props} isReady={false} />
})
.add('Submitting', () => {
  return <AddPoint {...props} isSubmitting={true} />
})