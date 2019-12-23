import React from 'react';
import {View, StyleSheet} from 'react-native';
import {Button} from 'react-native-elements';
import {If} from '../../../ui/common/if';
import {Colors} from '../../styles/colors';

interface ActionButtonsOnSkillOnScreenProps {
  activeButtons: any;
  onActionButtonOnSkillPress: (name: string) => void;
}

export const ActionButtonsOnSkillOnScreen: React.FC<ActionButtonsOnSkillOnScreenProps> = ({
  activeButtons,
  onActionButtonOnSkillPress
}) => {
  
  const handleItemPress = (actionName: string) => {
    onActionButtonOnSkillPress(actionName);
  }

  const visibleButtons = activeButtons;

  return (
    <View style={style.container}>
      <If e={visibleButtons.edit} >
        <ActionButton iconName="edit" onPress={() => handleItemPress('edit')} />
      </If>
      <If e={visibleButtons.viewExample} >
        <ActionButton iconName="info" onPress={() => handleItemPress('view_example')} />
      </If>
      <If e={visibleButtons.searchImage} >
        <ActionButton iconName="google" iconType="font-awesome" onPress={() => handleItemPress('search_image')} />
      </If>
      <If e={visibleButtons.viewLesson} >
        <ActionButton iconName="book-open-page-variant" iconType="material-community" onPress={() => handleItemPress('view_lesson')} />
      </If>
      <If e={visibleButtons.master} >
        <ActionButton iconName="hand-grab-o" iconType="font-awesome" onPress={() => handleItemPress('master')} />
      </If>
      <If e={visibleButtons.playSound} >
        <ActionButton iconName="volume-up" iconType="font-awesome" onPress={() => handleItemPress('play_sound')} />
      </If>
    </View>
  );
}

interface ActionButtonProps{
  iconName?: string;
  iconType?: string;
  onPress?: () => void;
}

const ActionButton: React.FC<ActionButtonProps> = ({iconName, iconType, onPress}) => {
  return (
    <Button 
      icon={{name: iconName, type: iconType, size: 40, color: Colors.secondary}} 
      buttonStyle={style.button} 
      containerStyle = {style.buttonContainer}
      iconContainerStyle={style.iconContainer} 
      onPress={onPress} 
    />
  );
}

const style = StyleSheet.create({
  container: {
    maxWidth: 500,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'nowrap',
  },
  button: {
    width: 50,
    height: 50,
    padding: 0,
    backgroundColor: 'transparent',
  },
  buttonContainer: {
    padding: 5,
  },
  iconContainer: {
    //backgroundColor: 'green'
  }
})