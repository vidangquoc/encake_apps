import React, {useState} from 'react';
import {storiesOf} from '../StoriesOf';
import {View, Button, Text} from 'react-native';
import {AppActionSheet} from '../../ui/common/app-action-sheet';
import {AppRootDecorator} from '../decorators/decorators.deco';

const props = () => {
  return {
    open: true,
    items: [
      {
        title: "Item 1",
        textColor: "red",
        onPress: () => { console.log("Item 1 pressed")}
      },
      {
        title: "Item 2",
        textColor: "red",
        onPress: () => { console.log("Item 2 pressed")}
      },
      {
        title: "Item 3",
        textColor: "red",
        onPress: () => { console.log("Item 3 pressed")}
      }
    ],
    cancelItem: {
      title: "Cancel",
      textColor: 'green',
      iconName: 'add',
      iconColor: 'green',
      iconSize: 30
    },
    onClose: () => { console.log('Close') }
  }
}

storiesOf('Common', module)
.addDecorator(AppRootDecorator)
.add('Boot', () => {
  return <Text>Booted</Text>
})
/*
.add('Action Sheet', () => {
  const [open, setOpen] = useState(true);
  return (
    <View style={{width: '100%', height: '100%'}}>
      <Button title="Open Action Sheet" onPress={() => { setOpen(true) }} />
      <AppActionSheet {...props()} open={open} onClose={ () => {setOpen(false) }} />
    </View>
  )
})
*/