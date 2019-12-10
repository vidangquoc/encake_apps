import React from 'react';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {LoggedLayoutDecorator} from '../decorators/decorators.deco';
import {EditPointScreen} from '../../common/ui/screens/edit-point/edit-point.screen';
import {interpret} from '../test-data/point.data';
import {Point} from '../../common/models/point';

const props = {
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
  onSubmit: action('Submit')
}

storiesOf('Screens.EditPoint', module)
.addDecorator(story => LoggedLayoutDecorator(story))
.add('Default', () => {
  return <EditPointScreen {...props} />
})
.add('With Errors', () => {
  const errorMessages = {
    content: 'Hay nhap noi dung',
    pointType: 'Hay chon tu loai',
    meaning: 'Hay nhap nghia tieng Viet',
    mainExampleContent: 'Hay nhap vi du',
    mainExampleMeaning: 'Hay nhap nghia vi du',
  }
  return <EditPointScreen {...props} point={{} as Point} errorMessages={errorMessages} />
})
.add('Loading', () => {
  return <EditPointScreen {...props} isReady={false} />
})
.add('Submitting', () => {
  return <EditPointScreen {...props} isSubmitting={true} />
})