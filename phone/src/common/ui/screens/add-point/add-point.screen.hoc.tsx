import React, {useContext, useEffect} from 'react';
import {observer} from 'mobx-react-lite';
import {addPointScreenController} from './add-point.screen.ctl';
import {PointForm} from './point-form';
import {useHistory} from 'react-router';

const AddPointScreenHoc: React.FC = observer(({}) => {
  const ctl = useContext(addPointScreenController);

  useEffect(() => {
    ctl.onScreenInit();
  }, [ctl]);

  const history = useHistory();
  const handleBackButtonPress = () => {
    history.goBack();
  }

  return (
    <PointForm
      mode='add'
      point = {ctl.point}
      errorMessages = {ctl.errorMessages} 
      pointTypes = {ctl.pointTypes}
      isReady = {ctl.isReady}
      isSubmitting = {ctl.isSubmitting}
      onSubmit = {ctl.handleSubmit}
      onBackButtoPress = {handleBackButtonPress}
    />
  );
})

export {AddPointScreenHoc}