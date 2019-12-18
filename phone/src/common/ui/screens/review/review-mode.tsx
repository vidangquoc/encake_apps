import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {ButtonBig} from '../../common/app-buttons';
import {TextNormal, TextBig} from '../../common/app-texts';
import {FontSizes} from '../../styles/font-sizes';
import {Colors} from '../../styles/colors';

interface ReviewModeProps {
  mode: string;
  numberOfTotalPoints: number;
  numberOfDuePoints: number;
  onModeSwitch: (mode: string) => void;
}

export const ReviewMode: React.FC<ReviewModeProps> = ({
  mode,
  numberOfTotalPoints,
  numberOfDuePoints,
  onModeSwitch
}) => {

  return (
<View style={style.container}>
  <View style={style.buttons}>
    <ButtonBig 
      title="Học Mới"
      disabled={mode === 'learning'} 
      color={mode === 'learning' ? Colors.light : Colors.primary}
      onPress={() => {onModeSwitch('learning')}}
      buttonStyle={style.button}
    />
    <ButtonBig 
      title="Ôn Tập"
      disabled={mode !== 'learning'} 
      color={mode !== 'learning' ? Colors.light : Colors.primary}
      onPress={() => {onModeSwitch('reviewing')}}
      buttonStyle={[style.button, style.reviewButton]}
    />
  </View>
  <View style={style.statistics}>
    <Text style={style.text}>
      Đã học <Text style={style.highLightText} >{numberOfTotalPoints}</Text> mục, 
      cần ôn <Text style={style.warningText} >{numberOfDuePoints}</Text> mục
    </Text>
  </View>
</View>

    );
}

const style = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
  },
  buttons: {
    display: 'flex',
    flexDirection: 'row'
  },
  button: {
    minWidth: 100
  },
  reviewButton: {
    marginLeft: 5
  },
  statistics: {
    paddingTop: 5,
  },
  text: {
    fontSize: FontSizes.big,
  },
  highLightText: {
    color: Colors.secondary,
    fontSize: FontSizes.big,
  },
  warningText: {
    color: Colors.danger,
    fontSize: FontSizes.big,
  }
})