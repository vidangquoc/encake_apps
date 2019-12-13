import React from 'react';
import {Button} from 'react-native-elements';
import {textStyle} from '../styles/text.style';

interface AppButtonProps{
  title: any;
  style?: any;
  containerStyle?: any;
  disabled?: boolean;
  loading?: boolean;
  type?: any;
  onPress?: () => void;
}

export const ButtonNormal: React.FC<AppButtonProps> = ({style, ...otherProps}) => {
  return <Button {...otherProps} buttonStyle={style} titleStyle={textStyle.textBig1} />
} 

export const ButtonBig: React.FC<AppButtonProps> = ({style, ...otherProps}) => {
  return <Button {...otherProps} titleStyle={textStyle.textBig2} />
}

export const ButtonBigger: React.FC<AppButtonProps> = ({style, ...otherProps}) => {
  return <Button {...otherProps} titleStyle={textStyle.textBig4} />
}

export const ButtonSmall: React.FC<AppButtonProps> = ({style, ...otherProps}) => {
  return <Button {...otherProps} titleStyle={[textStyle.textBig, {paddingTop: 0, paddingBottom: 2}]} />
}

export const ButtonSmaller: React.FC<AppButtonProps> = ({style, ...otherProps}) => {
  return <Button {...otherProps} titleStyle={[textStyle.textNormal, {paddingTop: 0, paddingBottom: 2}]} />
}