import React from 'react';
import {storiesOf} from '../StoriesOf';
import {ButtonNormal, ButtonBig, ButtonBigger, ButtonSmall, ButtonSmaller } from '../../common/ui/common/app-buttons';
import {View} from 'react-native';
import {Button} from 'react-native-elements';
import {StyleSheet} from 'react-native';

const style = StyleSheet.create({
  buttonContainer: {
    paddingTop: 2,
    flexDirection: 'row', 
    alignSelf: 'flex-start'
  }
})

storiesOf('Common', module)
.add('Buttons', () => {
  return (
    <View>
      <View style={style.buttonContainer} >
        <Button title="Button Native" />
      </View>
      <View style={style.buttonContainer} >
        <ButtonNormal title="Button Normal" />
      </View>
      <View style={style.buttonContainer} >
        <ButtonBig title="Button Big" />
      </View>
      <View style={style.buttonContainer} >
        <ButtonBigger title="Button Bigger" />
      </View>
      <View style={style.buttonContainer} >
        <ButtonSmall title="Button Small" />
      </View>
      <View style={style.buttonContainer} >
        <ButtonSmaller title="Button Smaller" />
      </View>
    </View>
  )
})