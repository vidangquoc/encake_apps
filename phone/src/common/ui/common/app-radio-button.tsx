import React from 'react';
import {View, StyleSheet, TouchableOpacity} from 'react-native';
import {TextNormal} from '../common/app-texts';

interface RadioButtonProps{
  title?: string;
  selected?: boolean;
  onPress?: () => void;
}

export const RadioButton: React.FC<RadioButtonProps> = ({selected = false, title= '', onPress}) => {
  return (
    <TouchableOpacity style={radioButtonStyle.radioButtonContainer} onPress={onPress}>
      <View style={[radioButtonStyle.radioButton]}>
        {selected ? <View style={radioButtonStyle.radio}/>: null}
      </View>
      <TextNormal>&nbsp; {title}</TextNormal>
    </TouchableOpacity>
  );
}

const radioButtonStyle = StyleSheet.create({
  radioButtonContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioButton: {
    height: 24,
    width: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radio: {
    height: 12,
    width: 12,
    borderRadius: 6,
    backgroundColor: '#000',
  }
})