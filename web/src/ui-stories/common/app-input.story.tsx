import React, {useRef, useState} from 'react';
import {storiesOf} from '../StoriesOf';
import {View, Button} from 'react-native';
import {AppInput} from '../../common/ui/common/app-input';
import {AppRootDecorator} from '../decorators/decorators.deco';

storiesOf('Common.AppInput', module)
.addDecorator(AppRootDecorator)
.add('Required Label',() => (<Required/>))
.add('Reference',() => (<Reference/>) )
.add('OnChange',() => (<OnChange/>) )
;

function Required(){
  return (
    <View>
      <View style={{marginBottom: 10}} >
        <AppInput requiredLabel={"Required "} />
      </View>
    </View>
  );
}

const Reference = () => {
  const inputRef = useRef();

  function shake(){
    if(inputRef){
      inputRef?.current?.shake();
    }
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

const OnChange = () => {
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