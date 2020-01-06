import {decorate, observable, action} from 'mobx';
import {createContext} from 'react';
import {pointHttpService} from '../../../services/http/point.service';
import {Point} from '../../../models/point';
import {eventManager} from '../../../services/event-manager';

class AddPointScreenController{
  
  errorMessages = {}; 
  pointTypes = {}; 
  isReady = false; 
  isSubmitting = false; 
  point = new Point();
  
  onScreenInit = async() => {
    this.pointTypes = await pointHttpService.getTypes();
    this.isReady = true;
  }

  handleSubmit = async (point: Point) => {
    this.isSubmitting = true;
    this.errorMessages = {};

    pointHttpService.createPoint(point).then( (responseMessage) => {
      this.isSubmitting = false;
      this.point = new Point();
      eventManager.emitGlobal('OPEN_TOAST',{message: responseMessage, duration: 3000})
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

decorate(AddPointScreenController, {
  errorMessages: observable,
  pointTypes: observable,
  isReady: observable,
  isSubmitting: observable,
  point: observable,
  onScreenInit: action,
  handleSubmit: action
})

export const addPointScreenController = createContext(new AddPointScreenController());  