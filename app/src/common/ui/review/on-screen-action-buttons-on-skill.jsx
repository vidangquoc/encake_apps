import React from 'react';
import PropTypes from 'prop-types';
import {IonIcon} from '@ionic/react';
import {volumeHigh, hand, book, logoGoogle, create, information} from 'ionicons/icons';
import {actionButtonsOnSkillHoc} from './action-buttons-on-skill.hoc';

function OnScreenActionButtonsOnSkill(props){
  
  const handleClick = (actionName) => {
    props.onActionButtonOnSkillClick(actionName);
  }

  let visibleButtons = props.activeButtons;

  return (

<div id="actions">  
  {visibleButtons.edit &&
    <div className="button-container">
      <IonIcon onClick={() => handleClick('edit')} color='secondary' icon={create} />
    </div>
  }
  {visibleButtons.viewExample &&
    <div className="button-container">
      <IonIcon onClick={() => handleClick('view_example')} color='secondary' icon={information} />
    </div>
  }
  {visibleButtons.searchImage &&
    <div className="button-container">
      <IonIcon onClick={() => handleClick('search_image')} color='secondary' icon={logoGoogle} />
    </div>
  }
  {visibleButtons.viewLesson &&
    <div className="button-container">
      <IonIcon onClick={() => handleClick('view_lesson')} color='secondary' icon={book} />
    </div>
  }
  {visibleButtons.master &&
    <div className="button-container">
      <IonIcon onClick={() => handleClick('master')} color='secondary' icon={hand} />
    </div>
  }
  {visibleButtons.playSound &&
    <div className="button-container">
      <IonIcon onClick={() => handleClick('play_sound')} color='secondary' icon={volumeHigh} />
    </div>
  }
</div>

    )
}

OnScreenActionButtonsOnSkill.propTypes = {
  onActionButtonOnSkillClick: PropTypes.func.isRequired,
  activeButtons: PropTypes.object.isRequired,
}

const OnScreenActionButtonsOnSkillHoc = actionButtonsOnSkillHoc(OnScreenActionButtonsOnSkill)
export {OnScreenActionButtonsOnSkill, OnScreenActionButtonsOnSkillHoc}