import React from 'react';
import {View, Text, StyleSheet, ActivityIndicator} from 'react-native';

export const Inline: React.FC = ({children}) =>{

  return (
    <View style={style.inline}>
      {children}
    </View>
  )
}

const style = StyleSheet.create({
  inline: {
    display: 'flex', 
    flexDirection: 'row', 
    alignSelf: 'flex-start'
  }
})