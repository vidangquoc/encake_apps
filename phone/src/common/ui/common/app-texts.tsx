import React, {Fragment} from 'react';
import {Text, TextStyle, TextProps} from 'react-native';
import {FontSizes} from '../styles/font-sizes';
import {Colors} from '../styles/colors';

interface AppTextProps extends TextProps{
  fontSize?: number;
}

const AppText: React.FC<AppTextProps> = ({style = {}, fontSize = FontSizes.normal, children, ...otherProps}) => {
  const textStyle = Object.assign(style, {fontSize: fontSize});
  return <Text {...otherProps} style={textStyle} >{children}</Text>
}

export const TextNormal: React.FC<TextProps> = (props) => {
  return <AppText {...props} fontSize={FontSizes.normal} />
}

export const TextBig: React.FC<TextProps> = (props) => {
  return <AppText {...props} fontSize={FontSizes.big} />
}

export const TextBig1: React.FC<TextProps> = (props) => {
  return <AppText {...props} fontSize={FontSizes.big1} />
}

export const TextBig2: React.FC<TextProps> = (props) => {
  return <AppText {...props} fontSize={FontSizes.big2} />
}

export const TextBig3: React.FC<TextProps> = (props) => {
  return <AppText {...props} fontSize={FontSizes.big3} />
}

export const TextBig4: React.FC<TextProps> = (props) => {
  return <AppText {...props} fontSize={FontSizes.big4} />
}

export const TextSmall: React.FC<TextProps> = (props) => {
  return <AppText {...props} fontSize={FontSizes.small} />
}

export const TextSmall1: React.FC<TextProps> = (props) => {
  return <AppText {...props} fontSize={FontSizes.small1} />
}

export const TextSmall2: React.FC<TextProps> = (props) => {
  return <AppText {...props} fontSize={FontSizes.small2} />
}

export const TextSmall3: React.FC<TextProps> = (props) => {
  return <AppText {...props} fontSize={FontSizes.small3} />
}

export const TextSmall4: React.FC<TextProps> = (props) => {
  return <AppText {...props} fontSize={FontSizes.small4} />
}

export const TextError: React.FC<AppTextProps> = ({style = {}, ...otherProps}) => {
  const textStyle = Object.assign(style, {color: Colors.danger});
  return <AppText {...otherProps} style={textStyle}  fontSize={FontSizes.normal} />
}

export const Spaces = ({number}) => {
  const spaces = [];
  for(let i = 0; i < number; i++){
    spaces.push(<Fragment key={i}>&nbsp;</Fragment>);
  }
  return <Fragment>{spaces}</Fragment>
}