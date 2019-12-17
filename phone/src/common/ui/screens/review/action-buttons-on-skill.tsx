import React from 'react';
import {AppActionSheet} from '../../common/app-action-sheet';
//import {actionButtonsOnSkillHoc} from './action-buttons-on-skill.hoc';

interface ActionButtonsOnSkillProps{
  open: boolean;
  activeButtons: any;
  onClose: () => void;
  onActionButtonOnSkillClick: (name: string) => void;
}

export const ActionButtonsOnSkill: React.FC<ActionButtonsOnSkillProps> = ({open, onClose, activeButtons, onActionButtonOnSkillClick}) => {
  
  const handlePress = (actioName: string) => {
    onActionButtonOnSkillClick(actioName);
  }

  const enabledButtons = activeButtons;
  const items = [{
    title: 'Chỉnh',
    iconName: 'edit',
    disabled: !enabledButtons.edit,
    onPress: () => {
      handlePress('edit');
    }
  }, {
    title: 'Xem Ví Dụ',
    iconName: 'info',
    disabled: !enabledButtons.viewExample,
    onPress: () => {
      handlePress('view_example');
    }
  }, {
    title: 'Xem hình trên Google',
    iconName: 'google',
    iconType: 'font-awesome',
    disabled: !enabledButtons.searchImage, 
    onPress: () => {
      handlePress('search_image');
    }
  }, {
    title: 'Xem Bài Học',
    iconName: 'book-open-page-variant',
    iconType: 'material-community',
    disabled: !enabledButtons.viewLesson, 
    onPress:  () => {
      handlePress('view_lesson');
    }
  }, {
    title: 'Đã Nắm Vững',
    iconName: 'hand-grab-o',
    iconType: 'font-awesome',
    disabled: !enabledButtons.master, 
    onPress: () => {
      handlePress('master');
    }
  }, {
    title: 'Nghe',
    iconName: "volume-up",
    disabled: !enabledButtons.playSound, 
    onPress: () => {
      handlePress('play_sound');
    }
  }];

  const cancelItem = {
    title: 'Đóng',
    iconName: 'close'
  }
  
  return (
    <AppActionSheet items={items} cancelItem={cancelItem} onClose={onClose} open={open} />
  );
}