import {ImageURISource} from 'react-native';

export interface AppImageCropperResult{
  filePath?: string;
  height?: number;
  width?: number;
}

export interface AppImageCropperProps{
  imageSource?: ImageURISource;
  imageContainerWidth?: number;
  imageContainerHight?: number;
  croppedImageWidth?: number;
  croppedImageHeight?: number;
  onFinish: (result: AppImageCropperResult) => void;
  onDownLoadError: (error: any) => void;
  onCropperError: (error: any) => void;
  onPickerError: (error: any) => void;
  onCameraError: (error: any) => void;
}