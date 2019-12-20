import React from 'react';
import {Image, View, StyleSheet} from 'react-native';
import {IllustratingImageProps} from './illustrating-image-props';

export const IllustratingImage: React.FC<IllustratingImageProps> = ({small, medium, big}) => {

  return (
    <Image 
      style={{resizeMode: 'stretch', width: '100%', height: '100%'}}
      source={[small, medium, big]}
    />    
  )
}
/* 

*/