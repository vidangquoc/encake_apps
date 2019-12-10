import React, {useContext, useEffect} from 'react';
import {useParams} from 'react-router';
import {observer} from 'mobx-react-lite';
import {editPointScreenController} from '../../../controllers/edit-point.screen.ctl';
import {PointForm} from '../add-point/point-form';

const EditPointScreenHoc: React.FC = observer(({}) => {
  const ctl = useContext(editPointScreenController);

  const params: any = useParams();
  useEffect(() => {
    const pointId = params.pointId;    
    ctl.onScreenInit(pointId);
  }, [ctl, params]);

  return (
    <PointForm
      mode='edit'
      point = {ctl.point}
      errorMessages = {ctl.errorMessages} 
      pointTypes = {ctl.pointTypes}
      isReady = {ctl.isReady}
      isSubmitting = {ctl.isSubmitting}
      onSubmit = {ctl.handleSubmit}
    />
  );
})

export {EditPointScreenHoc}