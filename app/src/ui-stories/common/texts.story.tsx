import React from 'react';
import {storiesOf} from '@storybook/react';
import {TextNormal, TextBig, TextBigger, TextSmall, TextSmaller } from '../../common/ui/common/texts';

storiesOf('Common.Texts', module)
.add('Normal', () => {
  return (
    <TextNormal>
      Text
    </TextNormal>
  )
})
.add('Big', () => {
  return (
    <TextBig>
      Text
    </TextBig>
  )
})
.add('Bigger', () => {
  return (
    <TextBigger>
      Text
    </TextBigger>
  )
})
.add('Small', () => {
  return (
    <TextSmall>
      Text
    </TextSmall>
  )
})
.add('Smaller', () => {
  return (
    <TextSmaller>
      Text
    </TextSmaller>
  )
})