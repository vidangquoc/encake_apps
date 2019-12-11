import React, {useContext} from 'react';
import {Text, TextProps} from 'react-native';
import {textStyle} from '../styles/text.style';
import {ThemeContext} from 'react-native-elements';

interface AppTextProps extends TextProps{
  fontSize?: number;
  style?: any;
}

export const TextNormal: React.FC<TextProps> = ({style, children}) => {
  return <Text style={[textStyle.textNormal, style]} >{children}</Text>
}

export const TextBig: React.FC<TextProps> = ({style, children}) => {
  return <Text style={[textStyle.textBig, style]} >{children}</Text>
}

export const TextBig1: React.FC<TextProps> = ({style, children}) => {
  return <Text style={[textStyle.textBig1, style]} >{children}</Text>
}

export const TextBig2: React.FC<TextProps> = ({style, children}) => {
  return <Text style={[textStyle.textBig2, style]} >{children}</Text>
}

export const TextBig3: React.FC<TextProps> = ({style, children}) => {
  return <Text style={[textStyle.textBig3, style]} >{children}</Text>
}

export const TextBig4: React.FC<TextProps> = ({style, children}) => {
  return <Text style={[textStyle.textBig4, style]} >{children}</Text>
}

export const TextSmall: React.FC<TextProps> = ({style, children}) => {
  return <Text style={[textStyle.textSmall, style]} >{children}</Text>
}

export const TextSmall1: React.FC<TextProps> = ({style, children}) => {
  return <Text style={[textStyle.textSmall1, style]} >{children}</Text>
}

export const TextSmall2: React.FC<TextProps> = ({style, children}) => {
  return <Text style={[textStyle.textSmall2, style]} >{children}</Text>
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