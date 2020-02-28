import React from 'react';
import {storiesOf} from '../StoriesOf';
import image from '../test-data/images/big_lovely_boy.jpg';
import {AppImageCropper} from '../../ui/common/app-image-cropper/app-image-cropper';

const props = () => {
  return {
    imageSource: image,
    cropperContainerWidth: 200,
    cropperContainerHeight: 200,
    cropBoxWidth: 160,
    cropBoxHeight: 160,
    croppedImageWidth: 400,
    croppedImageHeight: 400,
    isUploading: false,
    onDownLoadError: (e) => {console.log('Download Error', e)},
    onCropperError: (e) => {console.log('Cropper Error', e)},
    onPickerError: (e) => {console.log('Picker Error', e)},
    onCameraError: (e) => {console.log('Camera Error', e)},
    onFinish: (r) => {console.log("Finish", r)}
  }
}

storiesOf('Common.ImageCropper', module)
.add('Default', () => {
  return <AppImageCropper {...props()} /> 
})
.add('No Image', () => {
  return <AppImageCropper {...props()} imageSource={null} /> 
})
.add('Uploading', () => {
  return <AppImageCropper {...props()} isUploading={true} /> 
})
