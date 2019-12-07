import React, {useContext, useEffect} from 'react';
import {observer} from 'mobx-react-lite';
import {addPointScreenController} from '../../../controllers/add-point.screen.ctl';
import {PointForm} from './point-form';

const AddPointScreenHoc: React.FC = observer(({}) => {
  const ctl = useContext(addPointScreenController);

  useEffect(() => {
    ctl.onScreenInit();
  }, [ctl]);

  return (
    <PointForm
      mode='add'
      point = {ctl.point}
      errorMessages = {ctl.errorMessages} 
      pointTypes = {ctl.pointTypes}
      isReady = {ctl.isReady}
      isSubmitting = {ctl.isSubmitting}
      onSubmit = {ctl.handleSubmit}
    />
  );
})

export {AddPointScreenHoc}