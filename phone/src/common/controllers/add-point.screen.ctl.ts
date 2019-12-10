import {observable, action} from 'mobx';
import {createContext} from 'react';
import {pointHttpService} from '../services/http/point.service';
import {Point} from '../../common/models/point';
import {eventManager} from '../services/event-manager';

class AddPointScreenController{
  
  @observable errorMessages = {}; 
  @observable pointTypes = {}; 
  @observable isReady = false; 
  @observable isSubmitting = false; 
  @observable point = new Point();
  
  @action onScreenInit = async() => {
    this.pointTypes = await pointHttpService.getTypes();
    this.isReady = true;
  }

  @action handleSubmit = async (point: Point) => {
    this.isSubmitting = true;
    this.errorMessages = {};

    pointHttpService.createPoint(point).then( (responseMessage) => {
      this.isSubmitting = false;
      this.point = new Point();
      eventManager.emitGlobal('OPEN_TOAST',{message: responseMessage, color: 'success', duration: 3000})
    }).catch( error => {
      this.isSubmitting = false;
      if (error.status === 422) {
        this.errorMessages = error.errorMessages;
      }else{
        eventManager.emitGlobal('HANDLE_AJAX_ERROR',{error})
      }  
    });

  }
}

export const addPointScreenController = createContext(new AddPointScreenController());  