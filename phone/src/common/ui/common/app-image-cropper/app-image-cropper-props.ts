import {ImageURISource} from 'react-native';

export interface AppImageCropperResult{
  imagePath?: string;
  image?: File;
  crop: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

export interface AppImageCropperProps{  
  imageSource?: ImageURISource;
  cropperContainerWidth?: number;
  cropperContainerHeight?: number;
  cropBoxWidth?: number; //for web
  cropBoxHeight?: number; //for web
  imageContainerId?: string; //for web
  fileInputId?: string; //for web
  isUploading?: boolean; //for web
  croppedImageWidth?: number;//for phone apps, width of the image after it is cropped
  croppedImageHeight?: number;//for phone apps, height of the image after it is cropped  
  onFinish: (result: AppImageCropperResult) => void;
  onDownLoadError: (error: any) => void;
  onCropperError: (error: any) => void;
  onPickerError: (error: any) => void;
  onCameraError: (error: any) => void;
}