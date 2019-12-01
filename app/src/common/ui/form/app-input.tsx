import React, {forwardRef, RefObject} from 'react';
import {Input, InputProps} from 'react-native-elements';
import {TextNormal} from '../common/texts';

interface AppInputProps extends InputProps{
  ref?: RefObject<Input>;
  errorMessage?: any;
}

const AppInput: React.FC<AppInputProps> = forwardRef((props, ref: RefObject<Input>) => {
  let errorMessage = props.errorMessage;
  errorMessage = errorMessage ? <TextNormal>{errorMessage}</TextNormal> : null;
  return (
    <Input ref={ref} {...props} errorMessage={errorMessage} />
  );
})

export {AppInput}