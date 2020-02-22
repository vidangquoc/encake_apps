import React, {forwardRef, RefObject} from 'react';
import {Input, InputProps} from 'react-native-elements';
import {TextBig} from './app-texts';
import {FontSizes} from '../styles/font-sizes';
import {formStyle} from '../styles/form.style';

interface AppInputProps extends InputProps{
  ref?: RefObject<Input>;
  errorMessage?: any;
  requiredLabel?: string;
  value?: string;
}

export const AppInput: React.FC<AppInputProps> = forwardRef(({errorMessage, label, requiredLabel, value, ...otherProps}, ref: RefObject<Input>) => {
  label = !requiredLabel ? label : (<RequiredLabel label={requiredLabel} />);
  value = value || '';

  return (
    <Input ref={ref} {...otherProps} errorMessage={errorMessage} label={label} value={value} errorStyle={{fontSize: FontSizes.normal}} />
  );
})

const RequiredLabel = ({label}) => {
  return <TextBig style={formStyle.label} >{label}<TextBig style={{color: 'red'}}>*</TextBig></TextBig>
}