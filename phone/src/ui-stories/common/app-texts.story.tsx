import React from 'react';
//import {storiesOf} from '@storybook/react';
import {storiesOf} from '../StoriesOf';
import {TextNormal, TextBig, TextBig1, TextBig2, TextBig3, TextBig4, TextSmall, TextSmall1, TextSmall2, TextSmall3, TextSmall4, TextError } from '../../common/ui/common/app-texts';
import {View} from 'react-native';

storiesOf('Common', module)
.add('Texts', () => {
  return (
    <View>
      <TextNormal>Normal</TextNormal>
      <TextBig>Big</TextBig>
      <TextBig1>Big1</TextBig1>
      <TextBig2>Big2</TextBig2>
      <TextBig3>Big3</TextBig3>
      <TextBig4>Big4</TextBig4>
      <TextSmall>Small</TextSmall>
      <TextSmall1>Small1</TextSmall1>
      <TextSmall2>Small2</TextSmall2>
      <TextSmall3>Small3</TextSmall3>
      <TextSmall4>Small4</TextSmall4>
      <TextError>This is an error message</TextError>
    </View>
  )
});