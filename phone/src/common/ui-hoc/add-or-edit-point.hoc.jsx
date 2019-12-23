
/*import React, {useEffect, useState} from 'react';
import {useLocation} from 'react-router';
import { pointHttpService, urlService } from '../';
import {AddOrEditPoint} from '../../ui';
import {useBind, eventManager} from '../../common/';

function AddOrEditPointHoc(props){
  const eventEmitterId = 'add-or-edit-point-ui';
  const eventListenerId = 'add-or-edit-point-hoc';

  const location = useLocation();
  
  const [state, setState] = useState({
    isReady: false,
    isEditing: false, 
    successMessage: '',
    errorMessages: {},
    pointTypes: {},
  });

  useEffect(() => {
    
    let pointId = urlService.getUrlParam(location.search, 'point-id');
    if( !pointId ){
      pointId = location.state ? location.state.pointId || null : null;
    }

    pointHttpService.getTypes().then( (pointTypes) => {
      if(pointId){
        pointHttpService.getPoint(pointId).then( (point)=> {
          setState((s) => { 
            return {...s,
              isReady: true,
              pointTypes: pointTypes,
              editedPoint: point,
              isEditing: true
            }
          })
        })
      }else{
        setState((s) => {
          return {...s,
            isReady: true,
            pointTypes: pointTypes,
          }
        });
      }
    });

  }, [location]);

  useBind(eventEmitterId, eventListenerId, (bind)=>{
    
    bind('submit', handleSubmit);
    bind('input-change', resetErrorMessage);

    function handleSubmit(point){

      setState((s) => { return {...s, 
        successMessage: ''
      }});
  
      if(state.isEditing){
        pointHttpService.updatePoint(state.pointId, point).then( (responseMessage) => {
          eventManager.emitGlobal('SHOW_TOAST',{message: responseMessage, color: 'success'})
        }).catch( error => {
          if (error.status === 422) {        
            setState((s) => {return {...s,
              errorMessages: error.errorMessages,
            }});
          }else{
            eventManager.emitGlobal('HANDLE_AJAX_ERROR',{error})
          }  
        });
      }else{
        
        pointHttpService.createPoint(point).then( (responseMessage) => {
          setState((s) => {return {...s,
            editedPoint: (s.editedPoint === null ? {} : null)
          }});

          eventManager.emitGlobal('SHOW_TOAST',{message: responseMessage, color: 'success'})
        }).catch( error => {
          if (error.status === 422) {
            setState((s) => {return {...s,
              errorMessages: error.errorMessages,
            }});
          }else{
            eventManager.emitGlobal('HANDLE_AJAX_ERROR',{error})
          }  
        });
      }
    }
  
    function resetErrorMessage({inputName}){
      setState((s) => {return {...s,
        errorMessages: {...s.errorMessages, [inputName]: ''}
      }})
    }

  });

  let passedProps = {
    isEditing: state.isEditing,
    point: state.editedPoint,
    isReady: state.isReady,
    successMessage: state.successMessage,
    errorMessages: state.errorMessages,
    pointTypes: state.pointTypes,
  }

  return <AddOrEditPoint {...passedProps} />
}

export {AddOrEditPointHoc};
*/