import React, {useRef, useState} from 'react';
import { storiesOf } from '@storybook/react';
import {View, Button} from 'react-native';
import {AppInput} from '../../common/ui/common/app-input';
import {AppRootDecorator} from '../decorators/decorators.deco';

storiesOf('Form.AppInput', module)
.addDecorator(AppRootDecorator)
.add('Default Value', DefaultValue)
.add('Reference', Reference)
.add('OnChange', OnChange)
;

function DefaultValue(props){
  const [defaultValue, setDefaultValue] = useState("1000");
  return (
    <View>
      <View style={{marginBottom: 10}} >
        <AppInput defaultValue={defaultValue} label={"Current Default: " + defaultValue} />
      </View>
      <Button onPress={()=>{ setDefaultValue(  (Math.random()*10000).toFixed() )}} title="Change Default" />
    </View>
  );
}

function Reference(props){
  const inputRef = useRef();

  function shake(){
      inputRef?.current?.shake();
  }
  return (
    <View>
      <View style={{marginBottom: 10}} >
        <AppInput ref={inputRef} />
      </View>
      <Button onPress={shake} title="Shake" />
    </View>
  );
}

function OnChange(props){
  const [value, setValue] = useState('Change Me');
  const inputRef = useRef();

  function handleChange(newValue){
    setValue(newValue);
  }

  return (
    <View>
      <View style={{marginBottom: 10}} >
        <AppInput ref={inputRef} label={"Current: " + value} value={value} onChangeText={(v) => {handleChange(v)}} />
      </View>
    </View>
  );
}