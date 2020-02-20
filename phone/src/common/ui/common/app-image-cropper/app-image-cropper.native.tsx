import React, {useState, Fragment} from 'react';
import {StyleSheet, View, Image} from 'react-native';
import {TextNormal} from '../app-texts';
import {ButtonNormal} from '../app-buttons';
import ImagePicker from 'react-native-image-crop-picker';
import {Colors} from '../../styles/colors';
import {AppImageCropperProps, AppImageCropperResult} from './app-image-cropper-props';
import RNFS from 'react-native-fs';

export const AppImageCropper: React.FC<AppImageCropperProps> = ({
  imageUrl = '',
  imageContainerWidth = 200,
  imageContainerHight = 200,
  croppedImageWidth = 200,
  croppedImageHeight = 200,
  onDownLoadError,
  onCropperError,
  onPickerError,
  onCameraError,
  onFinish
}) => {

  const openPicker = async() => {
    
    let image: any;
    try{
      image = await ImagePicker.openPicker({
        mediaType: 'photo',
        width: croppedImageWidth,
        height: croppedImageHeight,
        cropping: true
      }); 
    }catch(e){
      if(onPickerError){
        onPickerError(e);
      }
      return;
    }

    if(onFinish){
      onFinish({
        filePath: image.path,
        height: image.height,
        width: image.width,
      } as AppImageCropperResult);
    }
  }

  const openCamera = async () => {
    let image: any;

    try{
      image = await ImagePicker.openCamera({
        mediaType: 'photo',
        width: croppedImageWidth,
        height: croppedImageHeight,
        cropping: true,
      });
    }catch(e){
      if(onCameraError){
        onCameraError(e);
      }
      return;
    }

    if(onFinish){
      onFinish({
        filePath: image.path,
        height: image.height,
        width: image.width,
      } as AppImageCropperResult);
    }
  }

  const openCropper = async () => {
    
    //download image from url
    const fileName = imageUrl.substring(imageUrl.lastIndexOf('/') + 1, imageUrl.length);
    const filePath = RNFS.CachesDirectoryPath + '/' + fileName; 

    try{
      await RNFS.downloadFile({
        fromUrl: imageUrl,
        toFile: filePath
      }).promise;
    }catch(e){
      if(onDownLoadError){
        onDownLoadError(e);
      }
      return;
    };

    //open cropper
    let image: any;
    try{
      image  = await ImagePicker.openCropper({
        path: `file://${filePath}`,
        width: croppedImageHeight,
        height: croppedImageWidth
      })
    }catch(e){
      if(onCropperError){
        onCropperError(e);
      }
      return;
    };

    if(onFinish){
      onFinish({
        filePath: image.path,
        height: image.height,
        width: image.width,
      } as AppImageCropperResult);
    }
  }

  return (
    <View>
      <View style={[style.imageContainer, {width: imageContainerWidth, height: imageContainerHight}]} >
        {!!imageUrl &&
          <Fragment>
            <Image source={{uri: imageUrl}} style={style.image} />
            <View style={style.editButtonContainer}>
              <ButtonNormal color={Colors.lightContrast} onPress={openCropper} buttonStyle={[style.button]} icon={{name: 'edit', size: 40, color: Colors.light }} />
            </View>
          </Fragment>
        }
      </View>
      <View style={style.buttons}>
        <ButtonNormal color={Colors.lightContrast} onPress={openPicker} buttonStyle={[style.button]} icon={{name: 'photo-library', size: 40, color: Colors.light }} />
        <ButtonNormal color={Colors.lightContrast} onPress={openCamera} buttonStyle={[style.button, style.buttonMargin]} icon={{name: 'photo-camera', size: 40, color: Colors.light }} />
      </View>
    </View>
  );

}

const style = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'column',
  },
  imageContainer: {
    borderColor: 'pink',
    borderRadius: 5,
    borderWidth: 1,
    marginBottom: 10,
    position: 'relative',
  },
  image: {
    resizeMode: 'center',
    width: '100%',
    height: '100%',
  },
  buttons: {
    display: 'flex',
    flexDirection: 'row',
  },
  button: {
    padding: 0,
  },
  buttonMargin: {
    marginLeft: 10,
  },
  editButtonContainer: {
    position: 'absolute',
    right: 3,
    top: 3,
  },
});
