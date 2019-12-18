import React, {useState} from 'react';
import {Point} from '../../../models/point';
import {ActionButtonsOnSkill} from './action-buttons-on-skill';
import {View, Text, StyleSheet} from 'react-native';
import {If} from '../../common/if';
import {TextBig} from '../../common/app-texts';
import {ButtonNormal, ButtonBig, ButtonBigger} from '../../common/app-buttons';
import {Colors} from '../../styles/colors';

interface BottomButtonsProps{
  point: Point;
  stage: string;
  firstListening: boolean;
  showReminding: boolean;
  assertingQuestion: string;
  onActionButtonOnSkillClick: () => void;
  onAskingRemindButtonClick: () => void;
  onAskingNextButtonClick: () => void;
  onAssertingNoButtonClick: () => void;
  onAssertingYesButtonClick: () => void;
  onReinforcingFinish: () => void; 
  onFirstListeningClick: () => void;
}

const style = StyleSheet.create({
  buttonContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
  }  
})

export const BottomButtons: React.FC<BottomButtonsProps> = ({
  point,
  stage,
  firstListening,
  showReminding,
  assertingQuestion,
  onActionButtonOnSkillClick,
  onAskingRemindButtonClick,
  onAskingNextButtonClick,
  onAssertingNoButtonClick,
  onAssertingYesButtonClick,
  onReinforcingFinish, 
  onFirstListeningClick,
}) => {
  
  const [actionButtonsOnSkillShown, setActionButtonsOnSkillShown] = useState(false);

  const handleMoreActionsButtonClicked = () => {
    setActionButtonsOnSkillShown(true);
  }

  const handleAskingNextButtonClick = () => {
    if( firstListening ){
      onFirstListeningClick();
    }else{
      onAskingNextButtonClick();
    }
  }

  const handleActionButtonsOnSkillClose = () => {
    setActionButtonsOnSkillShown(false);
  }

  return (
    <View>
      
      <If e={stage === 'asserting'}>
        <View><TextBig>{assertingQuestion}</TextBig></View>
      </If>
      
      <View style={style.buttonContainer}>
        <If e={stage === 'asking' || stage === 'asserting'}>
          <ButtonBigger icon={{name: 'list', size: 40}} onPress={handleMoreActionsButtonClicked} disabled={firstListening} />
        </If>
        <If e = {stage === 'asking'}>
          <ButtonBigger title="Nhắc" onPress={onAskingRemindButtonClick} disabled={firstListening} style={{backgroundColor: Colors.warning}} />
          {/* 
          <ButtonBigger onClick={handleAskingNextButtonClick} className='bottom-button' size='large'>
            {!props.firstListening && <span>Tiếp </span>} <FontAwesomeIcon icon={faArrowRight} />
          </ButtonBigger>
          */}
        </If>
      </View>

      <ActionButtonsOnSkill onActionButtonOnSkillClick={onActionButtonOnSkillClick} activeButtons={{}} open={actionButtonsOnSkillShown} onClose={handleActionButtonsOnSkillClose} />

    </View>
  );

/*
  return (

<div className="bottom_btns">
  <div>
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
 */
}