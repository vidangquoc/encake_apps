import React, {useState, forwardRef, useEffect} from 'react';
import {IonInput} from '@ionic/react';

const AppInput = forwardRef((props, ref) => {
  const {defaultValue, onIonChange, ...others} = props;
  const debounceTime = props.debounce || 500;

  const [state, setState] = useState({
    inputValue: defaultValue || '',
    changeTimeout: null
  });

  function handleChange(event){

    const inputValue = event.target.value || '';
    
    if(inputValue !== state.inputValue){
      if(onIonChange){
        clearTimeout(state.changeTimeout);
        const newChangeTimout = setTimeout(() => onIonChange(event), debounceTime);
        setState({...state, inputValue, changeTimeout: newChangeTimout});
      }else{
        setState({...state, inputValue});
      }
    }
  }

  useEffect(
    //Update the input whenever default value change
    () => {
      setState((s) => {return {...s, inputValue: defaultValue}})
    }
  , [defaultValue]);


  const passedProps = {
    ...others,
    ref: ref,
    value: state.inputValue,
    onIonChange: handleChange,
    debounce: 0,
  }

  return <IonInput {...passedProps} />
})

export default AppInput;
export {AppInput}