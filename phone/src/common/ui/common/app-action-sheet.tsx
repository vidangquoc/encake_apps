import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

interface ActionSheetProps{}

export const AppActionSheet: React.FC<ActionSheetProps> = () => {
  return (
    <View>
      <Text>
        Action Sheet
      </Text>
    </View>
  );
}

const style = StyleSheet.create({
  actionSheet: {
    position: 'absolute',
    bottom: 0
  }  
})