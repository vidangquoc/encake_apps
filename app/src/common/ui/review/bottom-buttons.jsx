import React, {useState} from 'react';
import PropTypes from 'prop-types';
import {AppButton} from '../../ui';
import {ActionButtonsOnSkillHoc as ActionButtonsOnSkill} from './action-buttons-on-skill';
import {IonIcon} from '@ionic/react';
import {list} from 'ionicons/icons';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import {faQuestion, faArrowRight} from '@fortawesome/free-solid-svg-icons'

function BottomButtons(props){
  
  const [actionButtonsOnSkillShown, setActionButtonsOnSkillShown] = useState(false);

  const handleMoreActionsButtonClicked = () => {
    setActionButtonsOnSkillShown(true);
  }

  const handleAskingNextButtonClick = () => {
    if( props.firstListening ){
      props.onFirstListeningClick();
    }else{
      props.onAskingNextButtonClick();
    }
  }

  const handleActionButtonsOnSkillClose = () => {
    setActionButtonsOnSkillShown(false);
  }

  return (

<div className="bottom_btns">
  {props.stage === 'asserting' &&
    <div id="asserting_question">
      {props.assertingQuestion}
    </div>
  }
  <div>

  {(props.stage === 'asking' || props.stage === 'asserting') &&
    <AppButton onClick={handleMoreActionsButtonClicked} disabled={props.firstListening} color='light' size='large'>
      <IonIcon icon={list} />
    </AppButton>
  }
    <ActionButtonsOnSkill {...props} open={actionButtonsOnSkillShown} onClose={handleActionButtonsOnSkillClose} />

    {props.stage === 'asking' && 
      <span>
        <AppButton onClick={props.onAskingRemindButtonClick} disabled={props.firstListening} className="bottom-button" size='large' color='warning'>
          Nhắc <FontAwesomeIcon icon={faQuestion} />
        </AppButton>
        
        <AppButton onClick={handleAskingNextButtonClick} className='bottom-button' size='large'>
          {!props.firstListening && <span>Tiếp </span>} <FontAwesomeIcon icon={faArrowRight} />
        </AppButton>
      </span>
    }

    {props.stage === 'asserting' &&
      <span>
        <AppButton onClick={props.onAssertingNoButtonClick} className="bottom-button" size='large' color='warning' >
          Không
        </AppButton>
        <AppButton onClick={props.onAssertingYesButtonClick} className="bottom-button" size='large' >
            Đúng
        </AppButton>
      </span>
    }

    {props.stage === 'reinforcing' &&
      <span>
        <AppButton onClick={props.onReinforcingFinish} className="bottom-button" size='large' >
            <span>Tiếp</span> <FontAwesomeIcon icon={faArrowRight} />
        </AppButton>
      </span>
    }

  </div>
</div>

  );
}

BottomButtons.propTypes = {
  point: PropTypes.object.isRequired,
  stage: PropTypes.string.isRequired,
  firstListening: PropTypes.bool.isRequired,
  showReminding: PropTypes.bool.isRequired,
  assertingQuestion: PropTypes.string,
  onActionButtonOnSkillClick: PropTypes.func.isRequired,
  onAskingRemindButtonClick: PropTypes.func.isRequired,
  onAskingNextButtonClick: PropTypes.func.isRequired,
  onAssertingNoButtonClick: PropTypes.func.isRequired,
  onAssertingYesButtonClick: PropTypes.func.isRequired,
  onReinforcingFinish: PropTypes.func.isRequired, 
  onFirstListeningClick: PropTypes.func.isRequired,
}

export {BottomButtons}