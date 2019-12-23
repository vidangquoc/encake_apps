import React, {Fragment, forwardRef} from 'react';
import {Picker, StyleSheet} from 'react-native';
import {AppInput} from './app-input';

interface AppPickerProps{
  label?: string;
  requiredLabel?: string;
  blankItemLabel? : string;
  selectedValue?: string;
  options?: any;
  errorMessage?: string;
  onValueChange: (value: any, index: number) => void;
}

export const AppPicker: React.FC<AppPickerProps> = ({label, requiredLabel, blankItemLabel, errorMessage, selectedValue, options = {}, onValueChange}) => {
  return (
    <AppInput label={label} requiredLabel={requiredLabel} errorMessage={errorMessage} inputComponent={ forwardRef(() => 
        <PickerComponent options = {options} selectedValue = {selectedValue} blankItemLabel={blankItemLabel} onValueChange={onValueChange} /> 
      )} 
    />
    );
}

const PickerComponent = ({options, selectedValue, blankItemLabel, onValueChange}) => {
  return ( 
    <Picker style={style.picker}
      selectedValue={selectedValue}
      onValueChange={onValueChange}
    >
      {PickerOptions(options, blankItemLabel)}
    </Picker>
  )
}

const PickerOptions = (options, blankItemLabel) => {
  const items = [];
  if(blankItemLabel){
    items.push(<Picker.Item key='' value='' label={blankItemLabel} />);
  }
  for(const key in options){
    items.push(<Picker.Item key={key} value={key} label={options[key]} />);
  }
  return items;
  //return <Fragment>{items}</Fragment>;
}

const style = StyleSheet.create({
  picker: {
    width: '100%', 
    height: 50, 
    borderWidth: 0, 
    backgroundColor: 'white'
  }
})
