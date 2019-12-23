import React, {useEffect, useState, useCallback} from 'react';
import {useParams, useHistory} from 'react-router';
import {pointHttpService} from '../';
import {EditPoint} from '../../ui';
import {eventManager} from '../../common/';

function EditPointHoc(props){
  
  const [state, setState] = useState({
    isReady: false,
    pointId: null,
    point: {},
    pointTypes: {},
    isSubmitting: false,
    successMessage: '',
    errorMessages: {},
  });

  const pointId = useParams().pointId;
  useEffect(() => {

    if(!pointId){
      eventManager.emitGlobal('SHOW_TOAST', {message: "Không tìm thấy id của từ", color: 'danger'});
      return;
    }

    pointHttpService.getTypes().then( (pointTypes) => {
      pointHttpService.getPoint(pointId).then( (point)=> {
        setState((s) => { 
          return {...s,
            isReady: true,
            pointTypes: pointTypes,
            pointId: pointId,
            point: point,
          }
        })
      })
    });

  }, [pointId]);
    
  const handleSubmit = useCallback( (point) => {

    setState((s) => { return {...s,
      isSubmitting: true,
    }});

    pointHttpService.updatePoint(point.id, point).then( (responseMessage) => {
      setState((s) => { return {...s,
        isSubmitting: false,
      }});
      eventManager.emitGlobal('SHOW_TOAST',{message: responseMessage, color: 'success'})
    }).catch( error => {
      if (error.status === 422) {        
        setState((s) => {return {...s,
          isSubmitting: false,
          errorMessages: error.errorMessages,
        }});
      }else{
        setState((s) => { return {...s,
          isSubmitting: false,
        }});
        eventManager.emitGlobal('HANDLE_AJAX_ERROR',{error})
      }  
    });

  }, [])

  const resetErrorMessage = useCallback( ({inputName}) =>{
    setState((s) => {return {...s,
      errorMessages: {...s.errorMessages, [inputName]: ''}
    }})
  }, [])

  const history = useHistory();
  let passedProps = {
    isReady: state.isReady,
    point: state.point,
    pointTypes: state.pointTypes,
    isSubmitting: state.isSubmitting,
    errorMessages: state.errorMessages,
    onSubmit: handleSubmit,
    onInputChange: resetErrorMessage,
    onBackButtonClick: () => { history.goBack() },
  }

  return <EditPoint {...passedProps} />
}

export {EditPointHoc};