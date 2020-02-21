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
  onChange?: (value: any) => void;
  containerStyle?: any;
  optionContainerStyle?: any;
}

export const RadioButtons: React.FC<RadioButtonsProps> = ({
  options = [], 
  selectedValue = null, 
  onChange,
  containerStyle = {},
  optionContainerStyle = {},
}) => {

  return (
    <View style={containerStyle}>
      {options.map((option, index) => {
        const optionStyle: any = [style.optionContainer, optionContainerStyle];
        if(index === 0){
          optionStyle.push(style.firstOption);
        }else if(index === options.length - 1){
          optionStyle.push(style.lastOption);
        }
        return(
          <View key={index} style={optionStyle}>
            <RadioButton 
              selected={option.value === selectedValue} 
              title={option.title} 
              onPress={() => {
                if(onChange){
                  onChange(option.value)
                }
              }} />
          </View>
        );
      })}
    </View>
  );
}

const style = StyleSheet.create({
  container: {
  },
  optionContainer: {
    paddingVertical: 3
  },
  firstOption: {
    paddingTop: 0,
    paddingLeft: 0,
  },
  lastOption: {
    paddingBottom: 0,
    paddingRight: 0,
  }
})