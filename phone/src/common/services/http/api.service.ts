import axios from 'axios';
import {urlService} from '../url.service';
import {Constants} from '../../config/constants';
import {authDataService} from './auth-data.service';
import {AjaxErrorResponse} from '../../classes/ajax-error-response';
import {AjaxSuccessResponse} from '../../classes/ajax-success-response';

class ApiService{

  post = async (path: string, data: any = {}, config: any = {}): Promise<AjaxSuccessResponse> => {
    this._addHeaders(config);
    try{
      const response: any = await axios.post(this._absUrl(path), data, config);
      return this._buildAjaxSuccessResponse(response);
    }catch(error){
      if(typeof error.toJSON === 'function'){ // ajax error
        throw this._buildAjaxErrorResponse(error)
      }
      throw error;
    }
  }

  put = async (path: string, data: any = {}, config: any = {}): Promise<AjaxSuccessResponse> => {
    this._addHeaders(config);
    try{
      console.log(config);
      const response: any = await axios.put(this._absUrl(path), data, config);
      return this._buildAjaxSuccessResponse(response);
    }catch(error){
      if(typeof error.toJSON === 'function'){ // ajax error
        throw this._buildAjaxErrorResponse(error)
      }
      throw error;
    }
  }

  get = async (path: string, config: any = {}): Promise<AjaxSuccessResponse> => {
    this._addHeaders(config);
    try{
      const response: any = await axios.get( this._absUrl(path), config);
      return this._buildAjaxSuccessResponse(response);
    }catch(error){
      if(typeof error.toJSON === 'function'){ // ajax error
        throw this._buildAjaxErrorResponse(error)
      }
      throw error;
    }
  }
  
  delete = async (path: string, config: any = {}): Promise<AjaxSuccessResponse> =>{
    this._addHeaders(config);
    try{
      const response: any = await axios.delete( this._absUrl(path), config);
      return this._buildAjaxSuccessResponse(response);
    }catch(error){
      if(typeof error.toJSON === 'function'){ // ajax error
        throw this._buildAjaxErrorResponse(error)
      }
      throw error;
    }
  }

  _addHeaders(config){

    config.timeout = 30000;

    if(!config.headers){
      config.headers = {};
    }

    config.headers = Object.assign({}, {
      'X-Requested-With': 'XMLHttpRequest',
      'Accept': 'application/json',
      'Content-Type': 'application/json',
      'API-VERSION': Constants.apiVersion,
    }, config.headers);

    const user = authDataService.currentUser || authDataService.currentUserFromLocalStorage;
    const anonymousToken = authDataService.currentAnonymousToken;

    if(user) {
      config.headers['AUTH-USER-ID'] = user.id;
      config.headers['AUTH-TOKEN'] = user.authToken; 
    } else if (anonymousToken) {
      config.headers['AUTH-TOKEN'] = anonymousToken;
    }
  }

  _absUrl(path): string{
    return urlService.apiUrl(path);
  }

  _buildAjaxErrorResponse(axiousErrorResponse): AjaxErrorResponse{
    
    const ajaxErrorResponse = new AjaxErrorResponse();
    ajaxErrorResponse.code = axiousErrorResponse.code;
    ajaxErrorResponse.message = axiousErrorResponse.message;
    
    if(axiousErrorResponse.response){
      ajaxErrorResponse.status = axiousErrorResponse.response.status;
      ajaxErrorResponse.statusText = axiousErrorResponse.response.statusText;
      ajaxErrorResponse.data = axiousErrorResponse.response.data;
      ajaxErrorResponse.response = axiousErrorResponse.response;
    }

    return ajaxErrorResponse;
  }

  _buildAjaxSuccessResponse(axiousSuccessResponse): AjaxSuccessResponse{
    
    const ajaxSuccessResponse = new AjaxSuccessResponse();
    ajaxSuccessResponse.status = axiousSuccessResponse.status;
    ajaxSuccessResponse.statusText = axiousSuccessResponse.statusText;
    ajaxSuccessResponse.data = axiousSuccessResponse.data;
    
    return ajaxSuccessResponse;
  }
  
}

export const apiService = new ApiService();
