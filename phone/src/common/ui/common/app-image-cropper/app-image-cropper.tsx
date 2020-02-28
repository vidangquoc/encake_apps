import React, {useEffect, useState, useCallback, Fragment} from 'react';
import {StyleSheet} from 'react-native';
import {View} from 'react-native';
import {Button} from 'react-native-elements';
import {AppImageCropperProps} from './app-image-cropper-props';
import 'cropperjs/dist/cropper.css';
import Cropper from 'cropperjs';
import {Colors} from '../../styles/colors';

export type AppImageCropperMode = 'display' | 'edit';

export const AppImageCropper: React.FC<AppImageCropperProps> = ({
  imageSource,
  cropperContainerWidth,
  cropperContainerHeight,
  cropBoxWidth,
  cropBoxHeight,
  imageContainerId = 'cropperImageContainerId',
  fileInputId = 'cropperFileInputId',
  isUploading,
  onFinish
}) => {

  const [cropper, setCropper] = useState(null);
  const [currentMode, setCurrentMode] = useState('display' as AppImageCropperMode);

  const setSizes = useCallback((cp: Cropper) => {

    let canvasWidth: number, canvasHeight: number;
    const canvas = cp.getCanvasData();
    const canvasRatio = canvas.naturalWidth/canvas.naturalHeight;
    const containerRatio = cropperContainerWidth/cropperContainerHeight;
    if(canvasRatio > containerRatio){
      canvasHeight = cropperContainerHeight;
      canvasWidth = canvasHeight*canvasRatio;
    }else{
      canvasWidth = cropperContainerWidth;
      canvasHeight = canvasWidth/canvasRatio;
    }
    const canvasTop = (cropperContainerHeight - canvasHeight)/2;
    const canvasLeft = (cropperContainerWidth - canvasWidth)/2;  
    cp.setCanvasData({top: canvasTop, left: canvasLeft, width: canvasWidth, height: canvasHeight});

    const top = (cropperContainerHeight - cropBoxHeight)/2;
    const left = (cropperContainerWidth - cropBoxWidth)/2;
    cp.setCropBoxData({top: top, left: left, width: cropBoxWidth, height: cropBoxHeight});

    //console.log('Natural Canvas', canvas.naturalWidth, canvas.naturalHeight);
    //console.log('Modified Canvas', {top: canvasTop, left: canvasLeft, width: canvasWidth, height: canvasHeight})
    //console.log({top: top, left: left, width: cropBoxWidth, height: cropBoxHeight});

  }, [cropBoxWidth, cropBoxHeight, cropperContainerWidth, cropperContainerHeight])

  const showImage = useCallback((imageUrl: string) => {
    const imageContainer = document.getElementById(imageContainerId);
    imageContainer.innerHTML = '';
    const image: any = document.createElement('img');
    imageContainer.appendChild(image);
    image.setAttribute('src', imageUrl);
    image.style.width = '100%';
    image.style.width = '100%';
    return image;
  }, [imageContainerId]);

  const clearImage = useCallback(() => {
    const imageContainer = document.getElementById(imageContainerId);
    imageContainer.innerHTML = '';
  }, [imageContainerId]);
  
  const clearFileInput = useCallback(() => {
    const input: any = document.getElementById(fileInputId);
    input.value = '';
  }, [fileInputId])

  const createCropper = useCallback( (imageUrl: string) => {
    const image = showImage(imageUrl);
    
    const newCropper = new Cropper(image, {
      cropBoxMovable: false,
      cropBoxResizable: false,
      dragMode: 'move',
      toggleDragModeOnDblclick: false,
      viewMode: 1,
      ready: () => {
        setSizes(newCropper);
      }
    });

    setCropper(newCropper);

  }, [setSizes, showImage])

  const destroyCropper = useCallback( () => {
    if(cropper){
      cropper.destroy();
    }
  }, [cropper])

  const zoomIn = () => {
    cropper.zoom(0.1);
  }

  const zoomOut = () => {
    cropper.zoom(-0.1);
  }

  const crop = () => {
    const fileInput: any = document.getElementById(fileInputId); 
    if(!cropper) return;
    const cropData = cropper.getData();
    onFinish({
      image: fileInput.files[0] as File,
      crop: {
        x: cropData.x,
        y: cropData.y,
        width: cropData.width,
        height: cropData.height,
      }
    });
    switchMode('display'); 
  }

  const handleFileChange = (event: any) => {
    const imageUrl = createImageObjectUrl();
    destroyCropper();
    createCropper(imageUrl);
    setCurrentMode('edit');
  }

  const browserSupportDataUri = () => {
    const input = document.createElement("input") as HTMLInputElement;
    input.setAttribute('type', 'file');
    return input.files && window.URL && window.URL.createObjectURL
  }

  const createImageObjectUrl = () => {
    const input = document.getElementById(fileInputId) as HTMLInputElement;
    const files = input.files;
    return window.URL.createObjectURL(files[0]); 
  }

  const switchMode = (newMode: AppImageCropperMode) => {
    if(newMode === 'display'){
      destroyCropper();
      if(imageSource){
        showImage(imageSource.uri);
      }else{
        clearImage();
      }
    }else{
      createCropper(imageSource.uri);
    }
    setCurrentMode(newMode);
  }

  //Effects
  //mount/unmount
  useEffect(() => {
    
    if(imageSource){
      showImage(imageSource.uri);
    }
    
    return () => {
      destroyCropper();
    }
  }, []);

  //update when imageSource change
  useEffect(() => {
    if(imageSource){
      showImage(imageSource.uri);
    }
  }, [imageSource, showImage]);
  
  return (
    <View style={[style.container]}>
      <View style={[style.imageOuterContainer, {width: cropperContainerWidth, height: cropperContainerHeight}]}>
        <div id={imageContainerId} style={{width: '100%', height: '100%', overflow: 'hidden'}}>
        </div>
      </View>
      <View style={style.buttons} >
        {currentMode === 'edit' &&
          <Fragment>
            <Button onPress={zoomIn} icon={{name: 'zoom-in', size: 38, color: Colors.light}} buttonStyle={[style.button, style.firstButton]} />
            <Button onPress={zoomOut} icon={{name: 'zoom-out', size: 38, color: Colors.light}} buttonStyle={style.button} />
            <Button onPress={crop} icon={{name: 'crop', size: 38, color: Colors.light}} buttonStyle={[style.button]} />
            <Button onPress={() => {switchMode('display')}} icon={{name: 'cancel', size: 38, color: Colors.light}} buttonStyle={[style.button]} />
          </Fragment>
        }
        {browserSupportDataUri() &&
          <View style={{display: currentMode === 'edit' ? 'none' : 'flex'}}>
            <input type='file' id={fileInputId} onChange={handleFileChange} style={{width: 0, height: 0}} />
            <label htmlFor={fileInputId}>
              {(() => {
                const buttonStyle: any[] = [style.button];
                if(currentMode === 'display'){
                  buttonStyle.push(style.firstButton);
                }
                return <Button onPress={clearFileInput} disabled={isUploading} loading={isUploading} icon={{name: 'file-upload', size: 38, color: Colors.light}} buttonStyle={buttonStyle} />
              })()}
            </label>
          </View>
        }
      </View>
    </View>
  );
}

const style = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'row',
  },
  imageOuterContainer: {
    borderColor: 'pink',
    borderRadius: 5,
    borderWidth: 1,
  },
  buttons: {
    display: 'flex',
    flexDirection: 'column',
  },
  button: {
    padding: 0,
    marginLeft: 2,
    marginTop: 10,
    width: 40,
    height: 40,
  },
  firstButton: {
    marginTop: 0,
  }
});