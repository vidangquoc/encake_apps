import React from 'react';
import {storiesOf} from '@storybook/react';
import {ButtonNormal, ButtonBig, ButtonBigger, ButtonSmall, ButtonSmaller } from '../../common/ui/common/app-buttons';
//import {TextNormal, TextBig, TextBig1, TextBig2, TextBig3, TextBig4} from '../../common/ui/common/app-texts';
import {View, Text} from 'react-native';
import {Button} from 'react-native-elements';
import {StyleSheet} from 'react-native';

const style = StyleSheet.create({
  c: {
    paddingTop: 2
  }
})


storiesOf('Common.Bottons', module)
.add('Normal', () => {
  return (
    <View style={{display: 'flex', flexDirection: 'column'}}>
      <Text style={style.c} >
        <Button title="Button Native" />
      </Text>
      <Text style={style.c} >
        <ButtonNormal title="Button Normal" />
      </Text>
      <Text style={style.c} >
        <ButtonBig title="Button Big" />
      </Text>
      <Text style={style.c} >
        <ButtonBigger title="Button Bigger" />
      </Text>
      <Text style={style.c} >
        <ButtonSmall title="Button Small" />
      </Text>
      <Text style={style.c} >
        <ButtonSmaller title="Button Smaller" />
      </Text>
    </View>
  )
})