import React, {forwardRef, RefObject} from 'react';
import {StyleSheet} from 'react-native';
import {Icon, IconProps} from 'react-native-elements';

interface AppIconProps{
  name: string;
  color?: string;
  type?: string;
  onPress?: () => void;
}

export const AppIcon: React.FC<AppIconProps> = (props) => {
  return <Icon {...props} />
}