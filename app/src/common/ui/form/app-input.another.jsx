import React, {useState, forwardRef, useEffect} from 'react';
import {IonInput} from '@ionic/react';

const AppInput = forwardRef((props, ref) => {
  const debounce = props.debounce === 0 ? 0 : (props.debounce || 500);
  return <IonInput {...props} ref={ref} debounce={debounce} />
})

export default AppInput;