import React from 'react';
import {Image} from 'react-native';
import {IllustratingImageProps} from './illustrating-image-props';

export const IllustratingImage: React.FC<IllustratingImageProps> = ({medium}) => {

  return (
    <Image 
      style={{resizeMode: 'stretch', width: '100%', height: '100%'}} 
      source={medium}
    />
  )
}

/*
specifyImageUrlKey() {
    
    let docHeight = domHelper.document_height();
    let docWidth = domHelper.document_width();
    
    if (docHeight > 900 && docWidth > 550) {
      return 'bigUrl';
    } else if (docHeight > 750 && docWidth > 450) {
      return 'mediumUrl';
    } else {
      return 'smallUrl';
    }
  }

  preloadImages(){
    if (this.props.images.length > 0 ) {
      for(let image of this.props.images) {
        domHelper.loadImage(image[this.imageUrlKey]);
      }
    }
  }
  */