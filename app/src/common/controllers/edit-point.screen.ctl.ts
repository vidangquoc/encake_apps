import {observable, action} from 'mobx';
import {createContext} from 'react';
import {pointHttpService} from '../services/http/point.service';
import {Point} from '../../common/models/point';
import {eventManager} from '../services/event-manager';

class EditPointScreenController{
  
  @observable errorMessages = {}; 
  @observable pointTypes = {}; 
  @observable isReady = false; 
  @observable isSubmitting = false; 
  @observable point = new Point();
  
  @action onScreenInit = async(pointId: number) => {
    try{
      this.pointTypes = await pointHttpService.getTypes();
      this.point = await pointHttpService.getPoint(pointId); 
      this.isReady = true;
    }catch(error){
      eventManager.emitGlobal('HANDLE_AJAX_ERROR',{error})
    }
  }

  @action handleSubmit = async (point: Point) => {
    this.isSubmitting = true;
    this.errorMessages = {};

    pointHttpService.updatePoint(point.id, point).then( (responseMessage) => {
      this.isSubmitting = false;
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

export const editPointScreenController = createContext(new EditPointScreenController());  