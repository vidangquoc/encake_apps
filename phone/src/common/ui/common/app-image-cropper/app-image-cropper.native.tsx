import React, {Fragment} from 'react';
import {StyleSheet, View, Image} from 'react-native';
import {ButtonNormal} from '../app-buttons';
import ImagePicker from 'react-native-image-crop-picker';
import {Colors} from '../../styles/colors';
import {AppImageCropperProps, AppImageCropperResult} from './app-image-cropper-props';
import RNFS from 'react-native-fs';
import {utilService} from '../../../services/util.service';
import { TextBig1 } from '../app-texts';

export const AppImageCropper: React.FC<AppImageCropperProps> = ({
  imageSource,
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

    const source = Image.resolveAssetSource(imageSource);
    
    let fileUri = '';
    const uri = source.uri;
    const isUrl = (new RegExp(/^https?:\/\//)).test(uri);

    if(isUrl){
      //download image from url
      const fileName = utilService.extractFileNameFromUrl(uri);
      const filePath = RNFS.CachesDirectoryPath + '/' + fileName; 

      try{
        await RNFS.downloadFile({
          fromUrl: uri,
          toFile: filePath
        }).promise;
      }catch(e){
        if(onDownLoadError){
          onDownLoadError(e);
        }
        return;
      };

      fileUri = `file://${filePath}`; 
    }else{
      fileUri = uri;
    }

    //open cropper
    let image: any;
    try{
      image  = await ImagePicker.openCropper({
        path: fileUri,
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
        {!!imageSource &&
          <Fragment>
            <Image source={imageSource} style={style.image} />
          </Fragment>
        }
      </View>
      <View style={style.buttons}>
        <ButtonNormal color={Colors.lightContrast} onPress={openPicker} buttonStyle={[style.button, style.firstButton]} icon={{name: 'photo-library', size: 40, color: Colors.light }} />
        <ButtonNormal color={Colors.lightContrast} onPress={openCamera} buttonStyle={[style.button]} icon={{name: 'photo-camera', size: 40, color: Colors.light }} />
        {!!imageSource &&
          <ButtonNormal color={Colors.lightContrast} onPress={openCropper} buttonStyle={[style.button]} icon={{name: 'edit', size: 40, color: Colors.light }} />
        }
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
    marginLeft: 10,
  },
  firstButton: {
    marginLeft: 0,
  }
});
