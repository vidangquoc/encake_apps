import React from 'react';
import {Text, PixelRatio, TextProps} from 'react-native';

//interface Props extends TextProps{
  //fontSize?: number;
//}

export const AppText: React.FC = ({children, ...otherProps}) => {
  
  /*
  //const fontSizeInPixel = (fontSize || 12)/PixelRatio.get();
  const fontSizeInPixel = fontSize;
  const fontStyle = {fontSize: fontSizeInPixel};
  let textStyle: any = fontStyle;
  
  if(style){
    if(Array.isArray(style)){
      textStyle = style.push(fontStyle)
    }else{
      textStyle = [style, fontStyle]
    }
  }
  */

  return (
    <Text>
      {children}
    </Text>
  );
}