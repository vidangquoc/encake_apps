import axios from 'axios';
import {urlService} from '../url.service';
import {Constants} from '../../config/constants';
import {authDataService} from './auth-data.service';
import {AjaxErrorResponse} from '../../classes/ajax-error-response';
import {AjaxSuccessResponse} from '../../classes/ajax-success-response';

class ApiService{

  post(path, data = {}, config = {}){

    this._addHeaders(config);

    return new Promise((resolve, reject)=> {
      
      axios.post(this._absUrl(path), data, config).then(response => {
        resolve(this._buildAjaxSuccessResponse(response));
      }).catch(error => {
        reject(this._buildAjaxErrorResponse(error));
      });

    });

  }

  put(path, data = {}, config = {}){

    this._addHeaders(config);
    
    return new Promise((resolve, reject)=> {
      
      axios.put(this._absUrl(path), data, config).then(response => {
        resolve(this._buildAjaxSuccessResponse(response));
      }).catch(error => {
        reject(this._buildAjaxErrorResponse(error));
      });

    });

  }

  get(path, config = {}){
    
    this._addHeaders(config);

    return new Promise((resolve, reject)=> {
      
      axios.get( this._absUrl(path), config).then(response => {
        resolve(this._buildAjaxSuccessResponse(response));
      }).catch(error => {
        reject(this._buildAjaxErrorResponse(error));
      });

    });

  }
  
  delete(path, config = {}){
    
    this._addHeaders(config);

    return new Promise((resolve, reject)=> {
      
      axios.delete( this._absUrl(path), config).then(response => {
        resolve(this._buildAjaxSuccessResponse(response));
      }).catch(error => {
        reject(this._buildAjaxErrorResponse(error));
      });

    });

  }

  _addHeaders(config){

    config.timeout = 30000;

    if(!config.headers){
      config.headers = {};
    }

    config.headers = Object.assign({}, config.headers, {
      'X-Requested-With': 'XMLHttpRequest',
      'Accept': 'application/json',
      'Content-Type': 'application/json',
      'API-VERSION': Constants.apiVersion,
    });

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
