import React, {useState} from 'react';
import {StyleSheet, View, LayoutChangeEvent, TouchableOpacity} from 'react-native';
import {Button, Icon} from 'react-native-elements';
import {IllustratingImage} from './illustrating-image';
import {IllustratingImageProps} from './illustrating-image-props';
import {ButtonSizes} from '../../../styles/button-sizes';
import {Colors} from '../../../styles/colors';

interface IllustratingImageShowerProps{
  images: IllustratingImageProps[];
}

export const IllustratingImageShower: React.FC<IllustratingImageShowerProps> = ({images = []}) => {

  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageSquareSize, setImageContainerSquareSize] = useState(10);

  const handleLayoutChange = (event: LayoutChangeEvent) => {
    const width = event.nativeEvent.layout.width;
    const height = event.nativeEvent.layout.height;
    setImageContainerSquareSize( width < height ? width : height );
  }

  const next = () => {
    let nextIndex = currentIndex + 1;
    if (nextIndex > images.length - 1) {
      nextIndex = images.length - 1;
    }
    setCurrentIndex(nextIndex);
  }

  const previous = () => {
    let previousIndex = currentIndex - 1;
    if (previousIndex < 0) {
      previousIndex = 0;
    }
    setCurrentIndex(previousIndex);
  }

  return (
    <View style={style.outerContainer} onLayout={handleLayoutChange} >
      <View style={[{width: imageSquareSize, height: imageSquareSize}]}>
        <IllustratingImage small = {images[currentIndex].small} medium={images[currentIndex].medium} big={images[currentIndex].big} />
        <View style={style.buttons} >
          <NavigationButton 
            iconName='arrow-back' 
            align='left' 
            disabled={currentIndex === 0}
            onPress={previous}
          />
          <NavigationButton 
            iconName='arrow-forward' 
            align='right' 
            disabled={currentIndex === images.length - 1} 
            onPress={next}
          />
        </View>
      </View>
    </View>
  )
}

const NavigationButton = ({iconName, align, disabled, onPress}) => {
  const justifyContent = align === 'right' ? 'flex-end' : 'flex-start';
  const backgroundColor = disabled ? Colors.light : Colors.primary;
  return (
    <TouchableOpacity style={[style.buttonContainer, {justifyContent: justifyContent}]} disabled={disabled} onPress={onPress}>
      <View style={[style.button, {backgroundColor: backgroundColor}]}>
        <Icon name={iconName} color='white' />
      </View>
    </TouchableOpacity>
  );
}

const style = StyleSheet.create({
  outerContainer: {
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttons: {
    position: 'absolute',
    width: '100%',
    bottom: 2,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 3,
  },
  buttonContainer: {
    width: 60,
    height: 60,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'flex-end',
    //backgroundColor: 'red',
  },
  button: {
    height: ButtonSizes.smaller,
    width: ButtonSizes.smaller,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
  }
  
});