import React from 'react';
import {StyleSheet} from 'react-native';
import {View} from 'react-native';
import {TextNormal} from '../../common/app-texts';
import {ButtonNormal} from '../../common/app-buttons';
import {AppImageCropperProps} from './app-image-cropper-props';

export const AppImageCropper: React.FC<AppImageCropperProps> = (props) => {
  return (<View>
    <TextNormal>Image Cropper Web</TextNormal>
  </View>);
}