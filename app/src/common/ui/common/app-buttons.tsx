import React from 'react';
import {Button, ButtonProps} from 'react-native-elements';
import {TextNormal, TextBig, TextBig1, TextBig2, TextBig3} from './app-texts';

interface AppButtonProps extends ButtonProps{
  height?: number;
  title: any;
}

export const AppButton: React.FC<AppButtonProps> = ({height, title, buttonStyle, ...otherProps}) => {
  const heightStyle = height ? {height: height} : {};
  let newButtonStyle: any = heightStyle;
  
  if(buttonStyle){
    if(Array.isArray(buttonStyle)){
      newButtonStyle = buttonStyle.push(heightStyle)
    }else{
      newButtonStyle = [buttonStyle, heightStyle]
    }
  }

  return (
    <Button  {...otherProps} title={title} buttonStyle={newButtonStyle} />
  );
}

export const ButtonNormal: React.FC<ButtonProps> = ({title, ...otherProps}) => {
  return <AppButton {...otherProps} title={<TextBig1>{title}</TextBig1>} />
}

export const ButtonBig: React.FC<ButtonProps> = ({title, ...otherProps}) => {
  return <AppButton {...otherProps} title={<TextBig2>{title}</TextBig2>} height={43} />
}

export const ButtonBigger: React.FC<ButtonProps> = ({title, ...otherProps}) => {
  return <AppButton {...otherProps} title={<TextBig3>{title}</TextBig3>} height={50} />
}

export const ButtonSmall: React.FC<ButtonProps> = ({title, ...otherProps}) => {
  return <AppButton {...otherProps} title={<TextBig>{title}</TextBig>} height={30} titleStyle={{paddingTop: 0, paddingBottom: 2}} />
}

export const ButtonSmaller: React.FC<ButtonProps> = ({title, ...otherProps}) => {
  return <AppButton {...otherProps} title={<TextNormal>{title}</TextNormal>} height={25} titleStyle={{paddingTop: 0, paddingBottom: 2}} />
}