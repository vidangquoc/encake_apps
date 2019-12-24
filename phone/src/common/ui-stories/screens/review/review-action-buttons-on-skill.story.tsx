import React, {useState} from 'react';
import {storiesOf} from '../../StoriesOf';
import {action} from '@storybook/addon-actions';
import {View, Button} from 'react-native';
import {ActionButtonsOnSkill} from '../../../ui/screens/review/action-buttons-on-skill';
import {ReviewPageDecorator} from '../../decorators/decorators.deco';

const props = () => { 
  return {
    //stage: 'asking',
    open: true,
    activeButtons: {
      'edit': true,
      'viewExample': true,
      'searchImage': true,
      'viewLesson': true,
      'master': true,
      'playSound': true
    },
    onActionButtonOnSkillPress: action("Action button on skill pressed!"),
  }
} 

storiesOf('Review.ActionButtonsOnSkill', module)
.addDecorator(story => ReviewPageDecorator(story))
.add('Enable All', () => <EnableAllStory />)
.add('Disable All', () => <DisableAllStory />)

const EnableAllStory = () => {
  const [open, setOpen] = useState(true);
  
  return ( 
    <View style={{width: '100%', height: '100%'}}>
      <Button onPress={() => {setOpen(true)}} title="Open"  />
      <ActionButtonsOnSkill {...props()} open={open} onClose={()=> {setOpen(false)}} />
    </View>
  )
}

const DisableAllStory = () => {
  const activeButtons = {
    'edit': false,
    'viewExample': false,
    'searchImage': false,
    'viewLesson': false,
    'master': false,
    'playSound': false
  }

  const [open, setOpen] = useState(true);
  return ( 
    <View style={{width: '100%', height: '100%'}} >
      <Button onPress={() => {setOpen(true)}} title="Open" />
      <ActionButtonsOnSkill {...props} activeButtons={activeButtons} open={open} onClose={()=> {setOpen(false)}} />
    </View>
  )
}