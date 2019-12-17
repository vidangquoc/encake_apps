import React, {useEffect, useState, useCallback} from 'react';
import {useHistory} from 'react-router';
import {pointHttpService} from '../';
import {AddPoint} from '../../ui';
import {eventManager} from '../../common/';

function AddPointHoc(props){

  const [state, setState] = useState({
    isReady: false,
    successMessage: '',
    errorMessages: {},
    isSubmitting: false,
    pointTypes: {},
    point: {},
    reset: false,
  });

  useEffect(() => {
    pointHttpService.getTypes().then( (pointTypes) => {
      setState((s) => {
        return {...s,
          isReady: true,
          pointTypes: pointTypes,
        }
      });
    });

  }, []);
    
  const handleSubmit = useCallback( (point) => {

    setState((s) => { return {...s, 
      isSubmitting: true,
      errorMessages: {},
    }});
      
    pointHttpService.createPoint(point).then( (responseMessage) => {
      setState((s) => {return {...s,
        isSubmitting: false,
        reset: true,
      }});
      eventManager.emitGlobal('SHOW_TOAST',{message: responseMessage, color: 'success'})
    }).catch( error => {
      if (error.status === 422) {
        setState((s) => {return {...s,
          isSubmitting: false,
          errorMessages: error.errorMessages,
        }});
      }else{
        setState((s) => {return {...s,
          isSubmitting: false,
        }});
        eventManager.emitGlobal('HANDLE_AJAX_ERROR',{error})
      }  
    });

  }, []);

  const resetErrorMessage = useCallback( ({inputName}) => {
    setState((s) => {return {...s,
      errorMessages: {...s.errorMessages, [inputName]: ''}
    }})
  }, [])

  const history = useHistory();
  let passedProps = {
    isReady: state.isReady,
    successMessage: state.successMessage,
    errorMessages: state.errorMessages,
    pointTypes: state.pointTypes,
    isSubmitting: state.isSubmitting,
    point: state.point,
    reset: state.reset,
    onSubmit: handleSubmit,
    onInputChange: resetErrorMessage,
    onBackButtonClick: () => {history.goBack()},
    onReset: () => {setState({...state, reset: false})},
  }

  return <AddPoint {...passedProps} />
}

export {AddPointHoc};