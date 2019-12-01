import React from 'react';
import {Text as NativeText, TextProps} from 'react-native';

interface AppTextProps extends TextProps{
  fontSize?: number;
  style?: any;
}

export const AppText: React.FC<AppTextProps> = ({fontSize, style, children, ...otherProps}) => {
  
  //const fontSizeInPixel = (fontSize || 12)/PixelRatio.get();
  const fontSizeInPixel = fontSize;
  const fontSizeStyle = fontSize ? {fontSize: fontSizeInPixel} : {};
  let textStyle: any = fontSizeStyle;
  
  if(style){
    if(Array.isArray(style)){
      textStyle = style.push(fontSizeStyle)
    }else{
      textStyle = [style, fontSizeStyle]
    }
  }

  return (
    <NativeText style={textStyle} {...otherProps} >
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

export const TextBigger: React.FC<TextProps> = ({children, ...otherProps}) => {
  return <AppText fontSize={18} {...otherProps}>{children}</AppText>
}

export const TextSmall: React.FC<TextProps> = ({children, ...otherProps}) => {
  return <AppText fontSize={12} {...otherProps}>{children}</AppText>
}

export const TextSmaller: React.FC<TextProps> = ({children, ...otherProps}) => {
  return <AppText fontSize={10} {...otherProps}>{children}</AppText>
}