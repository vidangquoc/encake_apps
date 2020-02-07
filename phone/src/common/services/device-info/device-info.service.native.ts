import {DeviceInfoI} from './device-info.interface';
import DeviceInfo from 'react-native-device-info';

class DeviceInfoService implements DeviceInfoI{
  apiLevel?: number = null;
  baseOs?: string = null; 
  brand?: string = null;
  osName?: string = null;
  osVersion?: string = null;
  osBuild?: string = null;
  osBuildTags?: string = null;
  osBuildType?: string = null;
  userAgent?: string = null;
  appVersion?: string = null;
  isEmulator?: boolean = null;
  deviceName?: string = null;
  deviceId?: string = null;
  deviceType?: string = null;
  deviceManufacturer?: string = null;
  appBuildNumber?: string = null;
  appBuildleId?: string = null;
  appLastUpdatedTime?: number = null;
  developmentCodeName?: string = null;

  async getInfo() {
    
    if(this.apiLevel === null){
      this.apiLevel = await DeviceInfo.getApiLevel();
    }

    if(this.baseOs === null){
      this.baseOs = await DeviceInfo.getBaseOs();
    }

    if(this.brand === null){
      this.brand = DeviceInfo.getBrand();
    }

    if(this.osName === null){
      this.osName = DeviceInfo.getSystemName();
    }

    if(this.osVersion === null){
      this.osVersion = DeviceInfo.getSystemVersion();
    }

    if(this.osBuild === null){
      this.osBuild = await DeviceInfo.getBuildId();
    }

    if(this.osBuildTags === null){
      this.osBuildTags = await DeviceInfo.getTags();
    }

    if(this.osBuildType === null){
      this.osBuildType = await DeviceInfo.getType();
    }

    if(this.userAgent === null){
      this.userAgent = await DeviceInfo.getUserAgent();
    }

    if(this.appVersion === null){
      this.appVersion = DeviceInfo.getVersion();
    }

    if(this.isEmulator === null){
      this.isEmulator = await DeviceInfo.isEmulator();
    }

    if(this.deviceType === null){
      this.deviceType = DeviceInfo.getDeviceType();
    }

    if(this.deviceName === null){
      this.deviceName = await DeviceInfo.getDeviceName();
    }

    if(this.deviceId === null){
      this.deviceId = DeviceInfo.getDeviceId();
    }

    if(this.deviceManufacturer === null){
      this.deviceManufacturer = await DeviceInfo.getManufacturer();
    }

    if(this.appBuildNumber === null){
      this.appBuildNumber = DeviceInfo.getBuildNumber();
    }

    if(this.appBuildleId === null){
      this.appBuildleId = DeviceInfo.getBundleId();
    }

    if(this.appLastUpdatedTime === null){
      this.appLastUpdatedTime = await DeviceInfo.getLastUpdateTime();
    }

    if(this.developmentCodeName === null){
      this.developmentCodeName = await DeviceInfo.getCodename();
    }

    return {
      apiLevel: this.apiLevel,
      baseOs: this.baseOs,
      brand: this.brand,
      osName: this.osName,
      osVersion: this.osVersion,
      osBuild: this.osBuild,
      osBuildTags: this.osBuildTags,
      osBuildType: this.osBuildType,
      userAgent: this.userAgent,
      appVersion: this.appVersion,
      isEmulator: this.isEmulator,
      deviceType: this.deviceType,
      deviceName: this.deviceName,
      deviceId: this.deviceId,
      deviceManufacturer: this.deviceManufacturer,
      appLastUpdatedTime: this.appLastUpdatedTime,
    }
  }
}

export const deviceInfoService = new DeviceInfoService();