import React, {useState, forwardRef, useEffect, RefObject} from 'react';
import {Input, InputProps} from 'react-native-elements';

interface AppInputProps extends InputProps{
  ref?: RefObject<Input>;
}

const AppInput: React.FC<AppInputProps> = forwardRef((props, ref: RefObject<Input>) => {
  return (
    <Input ref={ref} {...props} />
  );
})

export {AppInput}