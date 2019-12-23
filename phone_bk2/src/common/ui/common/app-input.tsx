import React, {forwardRef, RefObject} from 'react';
import {StyleSheet} from 'react-native';
import {Input, InputProps} from 'react-native-elements';
import {TextBig} from './app-texts';

interface AppInputProps extends InputProps{
  ref?: RefObject<Input>;
  errorMessage?: any;
  requiredLabel?: string;
  value?: string;
}

export const AppInput: React.FC<AppInputProps> = forwardRef(({errorMessage, label, requiredLabel, value, ...otherProps}, ref: RefObject<Input>) => {
  //errorMessage = errorMessage ? <TextError>{errorMessage}</TextError> : null;
  label = !requiredLabel ? label : (<RequiredLabel label={requiredLabel} />);
  value = value || '';

  return (
    <Input ref={ref} {...otherProps} errorMessage={errorMessage} label={label} value={value} />
  );
})

const RequiredLabel = ({label}) => {
  return <TextBig style={style.label} >{label}<TextBig style={{color: 'red'}}>*</TextBig></TextBig>
}

const style = StyleSheet.create({
  label: {
    color: "#86939e", 
    fontWeight: 'bold'
  }
})