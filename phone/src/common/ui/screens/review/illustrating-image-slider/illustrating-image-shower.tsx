import React, {useState, useEffect, useCallback} from 'react';
import {Image, View, LayoutChangeEvent} from 'react-native';
import {IllustratingImage} from './illustrating-image';

interface IllustratingImageShowerProps{
  illustratingImages: IllustratingImage;
}


export const IllustratingImageShower: React.FC<IllustratingImageShowerProps> = ({illustratingImages}) => {

  const [currentContainerSize, setCurrentContainerSize] = useState('small');
  const [currentImage, setCurrentImage] = useState(illustratingImages.small);

  const setCurrentImageAccordingToContainerSize = useCallback(() => {
    if(currentContainerSize === 'small'){
      setCurrentImage(illustratingImages.small);
    }else if(currentContainerSize === 'medium'){
      setCurrentImage(illustratingImages.medium);
    }else{
      setCurrentImage(illustratingImages.big);
    }
  }, [illustratingImages, setCurrentImage, currentContainerSize])

  const handleContainerLayoutChange = (event: LayoutChangeEvent) => {
    const width = event.nativeEvent.layout.width;
    const height = event.nativeEvent.layout.height;
    const size = width < height ? width : height;
    if(size <= 300){
      setCurrentContainerSize('small');
    }else if(size <= 400){
      setCurrentContainerSize('medium');
    }else{
      setCurrentContainerSize('big');
    }

    setCurrentImageAccordingToContainerSize();
  }

  useEffect(() => {
    setCurrentImageAccordingToContainerSize();
  }, [setCurrentImageAccordingToContainerSize]);

  return (
    <View style={{width: '100%', height: '100%'}} onLayout={handleContainerLayoutChange}>
      <Image 
        style={{resizeMode: 'stretch', width: '100%', height: '100%'}} 
        source={currentImage}
      />
    </View>  
  )
}