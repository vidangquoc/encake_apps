export interface AppImageCropperResult{
  filePath?: string;
  height?: number;
  width?: number;
}

export interface AppImageCropperProps{
  imageUrl?: string;
  imageContainerWidth?: number;
  imageContainerHight?: number;
  croppedImageWidth?: number;
  croppedImageHeight?: number;
  onFinish: (result: any) => void;
  onDownLoadError: (error: any) => void;
  onCropperError: (error: any) => void;
  onPickerError: (error: any) => void;
  onCameraError: (error: any) => void;
}