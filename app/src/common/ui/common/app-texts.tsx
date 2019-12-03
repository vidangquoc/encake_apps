import React, {useContext} from 'react';
import {Text as NativeText, TextProps} from 'react-native';
import {ThemeContext} from 'react-native-elements';

interface AppTextProps extends TextProps{
  fontSize?: number;
  style?: any;
}

export const AppText: React.FC<AppTextProps> = ({fontSize, style, children, ...otherProps}) => {
  const fontSizeStyle = fontSize ? {fontSize: fontSize} : {};
  
  return (
    <NativeText style={[style, fontSizeStyle]} {...otherProps} >
      {children}
    </NativeText>
  );
}

export const TextNormal: React.FC<TextProps> = ({children, ...otherProps}) => {
  return <AppText fontSize={14} {...otherProps}>{children}</AppText>
}

export const TextBig: React.FC<TextProps> = ({children, ...otherProps}) => {
  return <AppText fontSize={16} {...otherProps}>{children}</AppText>
}

export const TextBig1: React.FC<TextProps> = ({children, ...otherProps}) => {
  return <AppText fontSize={18} {...otherProps}>{children}</AppText>
}

export const TextBig2: React.FC<TextProps> = ({children, ...otherProps}) => {
  return <AppText fontSize={20} {...otherProps}>{children}</AppText>
}

export const TextBig3: React.FC<TextProps> = ({children, ...otherProps}) => {
  return <AppText fontSize={22} {...otherProps}>{children}</AppText>
}

export const TextBig4: React.FC<TextProps> = ({children, ...otherProps}) => {
  return <AppText fontSize={24} {...otherProps}>{children}</AppText>
}

export const TextSmall: React.FC<TextProps> = ({children, ...otherProps}) => {
  return <AppText fontSize={13} {...otherProps}>{children}</AppText>
}

export const TextSmall1: React.FC<TextProps> = ({children, ...otherProps}) => {
  return <AppText fontSize={12} {...otherProps}>{children}</AppText>
}

export const TextSmall2: React.FC<TextProps> = ({children, ...otherProps}) => {
  return <AppText fontSize={11} {...otherProps}>{children}</AppText>
}

export const TextSmall3: React.FC<TextProps> = ({children, ...otherProps}) => {
  return <AppText fontSize={10} {...otherProps}>{children}</AppText>
}

export const TextSmall4: React.FC<TextProps> = ({children, ...otherProps}) => {
  return <AppText fontSize={9} {...otherProps}>{children}</AppText>
}

export const TextError: React.FC<AppTextProps> = ({fontSize, style, children, ...otherProps}) => {
  const {theme} = useContext(ThemeContext);
  return (
    <AppText fontSize={fontSize || 14} style={[style, {color: theme.colors['error']}]} {...otherProps}>
      {children}
    </AppText>
  );
}