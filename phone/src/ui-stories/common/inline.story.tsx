import React from 'react';
import {storiesOf} from '../StoriesOf';
import {Inline} from '../../common/ui/common/inline';
import {View, Text, Button} from 'react-native';
//import {AppRootDecorator} from '../decorators/decorators.deco';

storiesOf('Common.Inline', module)
//.addDecorator(story => AppRootDecorator(story))
.add('Inline', () => {
  return (
    <View>
      <Text>These buttons are in one line: </Text>
      <Inline>
        <Button title="The Button" onPress={()=>{}} />
        <Button title="The Button" onPress={()=>{}} />
      </Inline>
      <Text>These buttons are in different lines: </Text>
      <Button title="The Button" onPress={()=>{}} />
      <Button title="The Button" onPress={()=>{}} />
    </View>
  ); 
})
