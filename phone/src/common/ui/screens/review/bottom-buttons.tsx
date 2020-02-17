import React, {useState, Fragment} from 'react';
import {Point} from '../../../models/point';
import {ActionButtonsOnSkill} from './action-buttons-on-skill';
import {View, StyleSheet, Text} from 'react-native';
import {TextBig3} from '../../common/app-texts';
import {ButtonBigger} from '../../common/app-buttons';
import {Colors} from '../../styles/colors';
import {activeActionButtonCalculator} from './active-action-button-calculator';

interface BottomButtonsProps{
  point: Point;
  stage: string;
  firstListening: boolean;
  showReminding: boolean;
  assertingQuestion: string;
  onActionButtonOnSkillPress: (action: string) => void;
  onAskingRemindButtonPress: () => void;
  onAskingNextButtonPress: () => void;
  onAssertingNoButtonPress: () => void;
  onAssertingYesButtonPress: () => void;
  onReinforcingFinish: () => void; 
  onFirstListeningPress: () => void;
}

export const BottomButtons: React.FC<BottomButtonsProps> = ({
  point,
  stage,
  firstListening,
  showReminding,
  assertingQuestion,
  onActionButtonOnSkillPress,
  onAskingRemindButtonPress,
  onAskingNextButtonPress,
  onAssertingNoButtonPress,
  onAssertingYesButtonPress,
  onReinforcingFinish, 
  onFirstListeningPress,
}) => {
  
  const [actionButtonsOnSkillShown, setActionButtonsOnSkillShown] = useState(false);

  const handleMoreActionsButtonPressed = () => {
    setActionButtonsOnSkillShown(true);
  }

  const handleAskingNextButtonPress = () => {
    if( firstListening ){
      onFirstListeningPress();
    }else{
      onAskingNextButtonPress();
    }
  }

  const handleActionButtonsOnSkillClose = () => {
    setActionButtonsOnSkillShown(false);
  }

  return (
    <View style={style.container}>
      {stage === 'asserting' &&
        <View style={style.assertingQuestion}>
          <TextBig3 style={{color: Colors.secondary}}>{assertingQuestion}</TextBig3>
        </View>
      }
      <View style={style.buttons}>
        <ButtonBigger 
          icon={{name: 'list', size: 30}} 
          onPress={handleMoreActionsButtonPressed} 
          disabled={firstListening} 
          color={Colors.light} 
        />
        {stage === 'asking' &&
          <Fragment>
            <ButtonBigger 
              buttonStyle={[style.button, style.buttonMargin]} 
              title="Nhắc" 
              onPress={onAskingRemindButtonPress} 
              disabled={firstListening} 
              color={Colors.warning} 
              //icon={{name: 'help-outline', size: 30, color: 'white', type: 'material-community'}}
              iconRight={true}
            />
            <ButtonBigger 
              buttonStyle={[style.button, style.buttonMargin]} 
              title={firstListening ? '' : 'Tiếp'} 
              onPress={handleAskingNextButtonPress} 
              icon={{name: 'arrow-forward', size: 30, color: 'white'}} 
              iconRight={true} 
            />
          </Fragment>
        }
        {stage === 'asserting' &&
          <Fragment>
            <ButtonBigger 
              buttonStyle={[style.button, style.buttonMargin]} 
              title="Không" 
              onPress={onAssertingNoButtonPress} 
              color={Colors.warning}
              
            />
            <ButtonBigger 
              buttonStyle={[style.button, style.buttonMargin]} 
              title="Đúng" 
              onPress={onAssertingYesButtonPress}
            />
          </Fragment>
        }
        {stage === 'reinforcing' &&
          <ButtonBigger 
            buttonStyle={[style.reenforcingButton, style.buttonMargin]} 
            title="Tiếp" onPress={onReinforcingFinish} 
            icon={{name: 'arrow-forward', size: 30, color: 'white'}} 
            iconRight={true} 
          />
        }
      </View>
      <ActionButtonsOnSkill 
        onActionButtonOnSkillPress={onActionButtonOnSkillPress} 
        activeButtons={activeActionButtonCalculator({
          point: point,
          stage: stage,
          showReminding: showReminding,
          firstListening: firstListening,
        })} 
        open={actionButtonsOnSkillShown} 
        onClose={handleActionButtonsOnSkillClose} 
      />
    </View>
  );
}

const style = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  assertingQuestion: {
    paddingBottom: 5
  },
  assertingText: {
    color: Colors.secondary
  },
  buttons: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 3,
  },
  buttonMargin: {
    marginLeft: 2,
  },
  button: {
    width: 100,
  },
  reenforcingButton: {
    width: 202
  }
})
