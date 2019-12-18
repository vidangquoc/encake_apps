import React from 'react';
import {storiesOf} from '../StoriesOf';
import {ButtonNormal, ButtonBig, ButtonBigger, ButtonSmall, ButtonSmaller } from '../../ui/common/app-buttons';
import {View} from 'react-native';
import {Button} from 'react-native-elements';
import {StyleSheet} from 'react-native';

const style = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'row',
  },
  buttonContainer: {
    paddingTop: 2,
    flexDirection: 'row', 
    alignSelf: 'flex-start'
  }
})

storiesOf('Common', module)
.add('Buttons', () => {
  return (
    <View style={style.container}>
      <View style={style.buttonContainer} >
        <ButtonSmaller title="Button Smaller" icon={{name: 'info'}} />
      </View>
      <View style={style.buttonContainer} >
        <ButtonSmall title="Button Small" icon={{name: 'info'}} />
      </View>
      {/* 
      <View style={style.buttonContainer} >
        <Button title="Button Native" />
      </View>
      */}
      <View style={style.buttonContainer} >
        <ButtonNormal title="Button Normal" icon={{name: 'info'}} />
      </View>
      <View style={style.buttonContainer} >
        <ButtonBig title="Button Big" icon={{name: 'info'}} />
      </View>
      <View style={style.buttonContainer} >
        <ButtonBigger title="Button Bigger" icon={{name: 'info'}} />
      </View>
    </View>
  )
})