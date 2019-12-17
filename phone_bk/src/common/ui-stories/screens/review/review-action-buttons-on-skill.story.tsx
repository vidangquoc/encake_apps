import React, {useState} from 'react';
import {storiesOf} from '../../../common/ui-stories/StoriesOf';
import {action} from '@storybook/addon-actions';
import {ActionButtonsOnSkill} from '../../../common/ui/screens/review/action-buttons-on-skill';
import {ReviewPageDecorator} from '../../decorators/decorators.deco';

let props = {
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
  onActionButtonOnSkillClick: action("Action button on skill clicked!"),
}

storiesOf('Review.ActionButtonsOnSkill', module)
.addDecorator(story => ReviewPageDecorator(story))
.add('Enable All', () => {

  const [open, setOpen] = useState(true);
  return ( 
    <div>
      <button onClick={() => {setOpen(true)}} style={{position:'absolute', left: '0', bottom: '0', width: '8em', height: '3em', border: 'solid green 1px'}} >Open</button>
      <ActionButtonsOnSkill {...props} open={open} onClose={()=> {setOpen(false)}} />
    </div>
  )
})
.add('Disable All', () => {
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
    <div>
      <button onClick={() => {setOpen(true)}} style={{position:'absolute', left: '0', bottom: '0', width: '8em', height: '3em', border: 'solid green 1px'}} >Open</button>
      <ActionButtonsOnSkill {...props} activeButtons={activeButtons} open={open} onClose={()=> {setOpen(false)}} />
    </div>
  )
})