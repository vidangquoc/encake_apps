import React, {useContext} from 'react';
import {Text, TextProps} from 'react-native';
import {FontSizes} from '../styles/font-sizes';

interface AppTextProps extends TextProps{
  fontSize?: number;
  style?: any;
}

export const TextNormal: React.FC<TextProps> = ({style, children}) => {
  return <Text style={[{fontSize: FontSizes.normal}, style]} >{children}</Text>
}

export const TextBig: React.FC<TextProps> = ({style, children}) => {
  return <Text style={[{fontSize: FontSizes.big}, style]} >{children}</Text>
}

export const TextBig1: React.FC<TextProps> = ({style, children}) => {
  return <Text style={[{fontSize: FontSizes.big1}, style]} >{children}</Text>
}

export const TextBig2: React.FC<TextProps> = ({style, children}) => {
  return <Text style={[{fontSize: FontSizes.big2}, style]} >{children}</Text>
}

export const TextBig3: React.FC<TextProps> = ({style, children}) => {
  return <Text style={[{fontSize: FontSizes.big3}, style]} >{children}</Text>
}

export const TextBig4: React.FC<TextProps> = ({style, children}) => {
  return <Text style={[{fontSize: FontSizes.big4}, style]} >{children}</Text>
}

export const TextSmall: React.FC<TextProps> = ({style, children}) => {
  return <Text style={[{fontSize: FontSizes.small1}, style]} >{children}</Text>
}

export const TextSmall1: React.FC<TextProps> = ({style, children}) => {
  return <Text style={[{fontSize: FontSizes.small1}, style]} >{children}</Text>
}

export const TextSmall2: React.FC<TextProps> = ({style, children}) => {
  return <Text style={[{fontSize: FontSizes.small2}, style]} >{children}</Text>
}

export const TextSmall3: React.FC<TextProps> = ({style, children}) => {
  return <Text style={[textStyle.textSmall3, style]} >{children}</Text>
}

export const TextSmall4: React.FC<TextProps> = ({style, children}) => {
  return <Text style={[textStyle.textSmall4, style]} >{children}</Text>
}

export const TextError: React.FC<AppTextProps> = ({style, children}) => {
  const {theme} = useContext(ThemeContext);
  return <Text style={[{color: theme.colors['error']}, textStyle.textNormal, style]} >{children}</Text>
}