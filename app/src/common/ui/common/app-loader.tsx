import React from 'react';
//import {IonRow, IonSpinner} from '@ionic/react';
import {View, Text, StyleSheet, ActivityIndicator} from 'react-native';
import { type } from 'os';

type AppLoaderSize = 'small' | 'large';

interface Props{
  size?: AppLoaderSize;
}

export const AppLoader: React.FC<Props> = ({size = 'large'}) =>{

  return (
    <View style={style.container}>
      <ActivityIndicator size={size} />
    </View>
  )
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  }
})