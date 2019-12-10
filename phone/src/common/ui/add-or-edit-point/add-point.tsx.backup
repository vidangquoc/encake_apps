import React from 'react';
import { PropTypes } from 'prop-types';
import {AppLoader} from '..';
import {IonRow, IonGrid, IonContent} from '@ionic/react';
import {AppCol, AppButton} from '..';
import {functionCaller} from '../../common';
import {PointForm} from './point-form';

function AddPoint(props){

  const call = functionCaller.setCallerName('add-point-ui');

  function handleBackButtonClick(){
    call('back-button-click', props.onBackButtonClick);
  }

  function handleSubmit(data){
    call('submit', props.onSubmit, data);
  }

  function handleInputChange(data){
    call('input-change', props.onInputChange, data)
  }

  if( !props.isReady ){
    return <AppLoader />;
  }

  if( props.reset ){
    call('will-reset', props.onReset);
  }

  const formProps = {
    point: {},
    errorMessages: props.errorMessages,
    pointTypes: props.pointTypes,
    onSubmit: handleSubmit,
    onInputChange: handleInputChange,
  }

  return (
  <IonContent id='add_point_page'>
    <IonGrid>
      <IonRow color="primary" className="ion-justify-content-center">
        <AppCol>
          {props.reset ? (
            null
          ) : (
            <PointForm {...formProps}  >
              <AppButton showProgress={props.isSubmitting} type="submit" size="large">Thêm</AppButton>
              &nbsp;&nbsp;
              <AppButton type="button" color='light' onClick={handleBackButtonClick}>
                Trở Về
              </AppButton>
            </PointForm>
          )}
        </AppCol>
      </IonRow>
    </IonGrid>
  </IonContent>
  );
}

AddPoint.propTypes = {
  point: PropTypes.object.isRequired,
  errorMessages: PropTypes.object.isRequired,
  pointTypes: PropTypes.object.isRequired,
  isReady: PropTypes.bool.isRequired,
  isSubmitting: PropTypes.bool.isRequired,
  reset: PropTypes.bool.isRequired,
  onSubmit: PropTypes.func.isRequired,
  onInputChange: PropTypes.func.isRequired,
  onBackButtonClick: PropTypes.func.isRequired,
  onReset: PropTypes.func.isRequired,
}

export {AddPoint};