import React from 'react';
import {storiesOf} from '../StoriesOf';
import {AppImageCropper} from '../../ui/common/app-image-cropper/app-image-cropper';

const props = () => {
  return {
    imageUrl: 'http://localhost:3000/system/uploads/point_image/image/1/big_1566779367_lovely_boy.jpg',
    imageContainerWidth: 300,
    imageContainerHight: 300,
    cropperWidth: 50,
    cropperHeight: 50,
    onDownLoadError: (e) => {console.log('Download Error', e)},
    onCropperError: (e) => {console.log('Cropper Error', e)},
    onPickerError: (e) => {console.log('Picker Error', e)},
    onCameraError: (e) => {console.log('Camera Error', e)},
    onFinish: (r) => {console.log("Finish", r)}
  }
}

storiesOf('Common', module)
.add('Default', () => {
  return <AppImageCropper {...props()} /> 
})