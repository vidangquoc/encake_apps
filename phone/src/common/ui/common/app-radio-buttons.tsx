import React from 'react';
import {View, StyleSheet} from 'react-native';
import {RadioButton} from './app-radio-button';

interface RadioButtonOption{
  value: any;
  title: string;
}

interface RadioButtonsProps{
  options?: RadioButtonOption[];
  selectedValue?: any;
  onChange: (value: any) => void;
}

export const RadioButtons: React.FC<RadioButtonsProps> = ({options = [], selectedValue = null, onChange = () => {}}) => {

  const handleOptionPress = (value: any) => {
    console.log(value);
  }

  return (
    <View style={style.container}>
      {options.map((option, index) => {
        const optionStyle: any = [style.optionContainer];
        if(index === 0){
          optionStyle.push(style.firstOption);
        }else if(index === options.length - 1){
          optionStyle.push(style.lastOption);
        }
        return(
          <View key={index} style={optionStyle}>
            <RadioButton selected={option.value === selectedValue} title={option.title} onPress={() => {onChange(option.value)}} />
          </View>
        );
      })}
    </View>
  );
}

const style = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: 'red',
  },
  optionContainer: {
    paddingVertical: 3
  },
  firstOption: {
    paddingTop: 0,
  },
  lastOption: {
    paddingBottom: 0,
  }
})