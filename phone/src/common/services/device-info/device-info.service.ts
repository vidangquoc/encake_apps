import {DeviceInfoI} from './device-info.interface';
import {
  //osName,
  //osVersion,
  //browserName,
  //browserVersion,
  //fullBrowserVersion,
  //mobileVendor,
  //mobileModel,
  //engineName,
  //engineVersion,
  //getUA,
  //deviceType,
  deviceDetect
} from 'react-device-detect';

class DeviceInfoService implements DeviceInfoI{
  async getInfo() {
    return deviceDetect();
  }
}

export const deviceInfoService = new DeviceInfoService();