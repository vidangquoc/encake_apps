import React from 'react';
import {Button, IconProps} from 'react-native-elements';
import {ButtonSizes} from '../styles/button-sizes';
import {FontSizes} from '../styles/font-sizes';
import {Colors} from '../styles/colors';

interface AppButtonProps{
  title?: string;
  color?: Colors;
  textColor?: Colors;
  disabled?: boolean;
  loading?: boolean;
  type?: string;
  icon?: IconProps;
  iconRight?: boolean;
  buttonStyle?: any;
  onPress?: () => void;
}

const AppButton = ({height, color = Colors.primary as string, textColor = 'white',  fontSize, type = '', buttonStyle = {}, ...otherProps}) => {
  if(type==='clear' || type === 'outline'){
    color = 'transparent';
    textColor = Colors.primary;
  }
  return <Button {...otherProps} buttonStyle={[buttonStyle, {height: height, backgroundColor: color}]} titleStyle={{fontSize: fontSize, color: textColor}} />
}

export const ButtonNormal: React.FC<AppButtonProps> = ({...props}) => {
  return <AppButton {...props} height={ButtonSizes.normal} fontSize={FontSizes.big1} />
} 

export const ButtonBig: React.FC<AppButtonProps> = (props) => {
  return <AppButton {...props} height={ButtonSizes.big} fontSize={FontSizes.big2} />
}

export const ButtonBigger: React.FC<AppButtonProps> = (props) => {
  return <AppButton {...props} height={ButtonSizes.bigger} fontSize={FontSizes.big4} />
}

export const ButtonSmall: React.FC<AppButtonProps> = (props) => {
  return <AppButton {...props} height={ButtonSizes.small} fontSize={FontSizes.big} />
}

export const ButtonSmaller: React.FC<AppButtonProps> = (props) => {
  return <AppButton {...props} height={ButtonSizes.smaller} fontSize={FontSizes.normal} />
}