import React from 'react';
import { View, StyleSheet } from 'react-native';

interface FeedbackContainerProps{
  buttons?: any;
}

export const FeedbackContainer: React.FC<FeedbackContainerProps> = ({
  buttons,
  children
}) => {
  
  return(
    <View style={style.container} >
      <View style={style.body}>
        {children}
      </View>
      {!!buttons && 
        <View style={style.buttons}>
          {buttons}
        </View>
      }
    </View>
  );
}

const style = StyleSheet.create({
  container: {
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  body: {
    flex: 1,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },
  buttons: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    paddingBottom: 3
  }
})