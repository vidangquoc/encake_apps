import React from 'react';
import {Button, ButtonProps} from 'react-native-elements';
import {TextNormal, TextBig, TextBig1, TextBig2, TextBig3, TextBig4} from './app-texts';
import {textStyle} from '../styles/text.style';

interface AppButtonProps{
  title: any;
  style?: any;
  disabled?: boolean;
  loading?: boolean;
  onPress?: () => void;
}

export const ButtonNormal: React.FC<AppButtonProps> = (props) => {
  return <Button {...props} titleStyle={textStyle.textBig1} />
} 

export const ButtonBig: React.FC<AppButtonProps> = (props) => {
  return <Button {...props} titleStyle={textStyle.textBig2} />
}

export const ButtonBigger: React.FC<AppButtonProps> = (props) => {
  return <Button {...props} titleStyle={textStyle.textBig4} />
}

export const ButtonSmall: React.FC<AppButtonProps> = (props) => {
  return <Button {...props} titleStyle={[textStyle.textBig, {paddingTop: 0, paddingBottom: 2}]} />
}

export const ButtonSmaller: React.FC<AppButtonProps> = (props) => {
  return <Button {...props} titleStyle={[textStyle.textNormal, {paddingTop: 0, paddingBottom: 2}]} />
}