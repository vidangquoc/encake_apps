import React from 'react';
import {Text} from 'react-native';
//import PropTypes from 'prop-types';
//import {IonActionSheet} from '@ionic/react';
//import {create, information, logoGoogle, book, hand, volumeHigh} from 'ionicons/icons';
//import {actionButtonsOnSkillHoc} from './action-buttons-on-skill.hoc';

interface ActionButtonsOnSkillProps{
  open: boolean;
  onClose: boolean;
  activeButtons: any;
  onActionButtonOnSkillClick: () => void;
}

export const ActionButtonsOnSkill: React.FC<ActionButtonsOnSkillProps> = () => {
  return (
    <Text>ActionButtonsOnSkill</Text>
  );
}

/*
function ActionButtonsOnSkillOLD(props){
  
  const handleClick = (actioName) => {
    props.onActionButtonOnSkillClick(actioName);
  }

  const enabledButtons = props.activeButtons;
  const buttons = [{
    text: 'Chỉnh',
    icon: create,
    cssClass: !enabledButtons.edit ? 'review-disabled-action' : '',
    handler: !enabledButtons.edit ? null : () => {
      handleClick('edit');
    }
  }, {
    text: 'Xem Ví Dụ',
    icon: information,
    cssClass: !enabledButtons.viewExample ? 'review-disabled-action' : '',
    handler: !enabledButtons.viewExample ? null : () => {
      handleClick('view_example');
    }
  }, {
    text: 'Xem hình trên Google',
    icon: logoGoogle,
    cssClass: !enabledButtons.searchImage ? 'review-disabled-action' : '',
    handler: !enabledButtons.searchImage ? null : () => {
      handleClick('search_image');
    }
  }, {
    text: 'Xem Bài Học',
    icon: book,
    cssClass: !enabledButtons.viewLesson ? 'review-disabled-action' : '',
    handler: !enabledButtons.viewLesson ? null : () => {
      handleClick('view_lesson');
    }
  }, {
    text: 'Đã Nắm Vững',
    icon: hand,
    cssClass: !enabledButtons.master ? 'review-disabled-action' : '',
    handler: !enabledButtons.master ? null : () => {
      handleClick('master');
    }
  }, {
    text: 'Nghe',
    icon: volumeHigh,
    cssClass: !enabledButtons.playSound ? 'review-disabled-action' : '',
    handler: !enabledButtons.playSound ? null : () => {
      handleClick('play_sound');
    }
  }, {
    text: 'Đóng',
    icon: 'close',
    role: 'cancel'
  }];

  return(
    <IonActionSheet
      isOpen={props.open}
      onDidDismiss={props.onClose}
      buttons={buttons}
      animated={false}
    >
    </IonActionSheet>
  );

}

ActionButtonsOnSkill.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onActionButtonOnSkillClick: PropTypes.func.isRequired,
  activeButtons: PropTypes.object.isRequired,
}

const ActionButtonsOnSkillHoc = actionButtonsOnSkillHoc(ActionButtonsOnSkill); 
export{ActionButtonsOnSkill, ActionButtonsOnSkillHoc}
*/