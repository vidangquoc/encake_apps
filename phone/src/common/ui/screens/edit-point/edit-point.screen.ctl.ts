import {decorate, observable, action} from 'mobx';
import {createContext} from 'react';
import {pointHttpService} from '../../../services/http/point.service';
import {Point} from '../../../models/point';
import {eventManager} from '../../../services/event-manager';

class EditPointScreenController{
  
  errorMessages = {}; 
  pointTypes = {}; 
  isReady = false; 
  isSubmitting = false; 
  point = new Point();
  
  onScreenInit = async(pointId: number) => {
    try{
      this.pointTypes = await pointHttpService.getTypes();
      this.point = await pointHttpService.getPoint(pointId); 
      this.isReady = true;
    }catch(error){
      eventManager.emitGlobal('HANDLE_AJAX_ERROR',{error})
    }
  }

  handleSubmit = async (point: Point) => {
    this.isSubmitting = true;
    this.errorMessages = {};

    pointHttpService.updatePoint(point.id, point).then( (responseMessage) => {
      this.isSubmitting = false;
      eventManager.emitGlobal('OPEN_TOAST',{message: responseMessage})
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

decorate(EditPointScreenController, {
  errorMessages: observable,
  pointTypes: observable,
  isReady: observable,
  isSubmitting: observable,
  point: observable,
  onScreenInit: action,
  handleSubmit: action,
})

export const editPointScreenController = createContext(new EditPointScreenController());  