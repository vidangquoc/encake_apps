import React, {useState} from 'react';
import { storiesOf } from '@storybook/react';
import { action } from '@storybook/addon-actions';
import {ActionButtonsOnSkillHoc} from '../../ui/review/action-buttons-on-skill';
import {ReviewPageDecorator} from '../decorators/decorators.deco';
import {interpret as point} from '../test-data/point.data';

const props = {
  stage: 'asking',
  point: point,
  open: true,
  onActionButtonOnSkillClick: action("Action button on skill clicked!"),
}

storiesOf('Review.ActionButtonsOnSkillHoc', module)
.addDecorator(story => ReviewPageDecorator(story))
.add('Default', () => {

  const [open, setOpen] = useState(true);
  return ( 
    <div>
      <button onClick={() => {setOpen(true)}} style={{position:'absolute', left: '0', bottom: '0', width: '8em', height: '3em', border: 'solid green 1px'}} >Open</button>
      <ActionButtonsOnSkillHoc {...props} open={open} onClose={()=> {setOpen(false)}} />
    </div>
  )
})