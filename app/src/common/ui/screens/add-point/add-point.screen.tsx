import React, {useState, useEffect} from 'react';
import {ScrollView, View} from 'react-native';
import {functionCallerService} from '../../../services/function-caller.service';
import {PointForm} from './point-form';
import {Point} from '../../../models/point';
import {AppLoader} from '../../common/app-loader';
import {ButtonNormal} from '../../common/app-buttons';
import {formStyle} from '../../styles/form.style';

interface AddPointProps{
  point: Point;
  errorMessages: any;
  pointTypes: any;
  isReady: boolean;
  isSubmitting: boolean;
  onSubmit: (point: Point) => void;
}

const AddPointScreen: React.FC<AddPointProps> = ({
  point,
  errorMessages, 
  pointTypes, 
  isReady, 
  isSubmitting, 
  onSubmit,
}) => {
  
  const call = functionCallerService.setCallerName('add-point-ui');
  const [ownPoint, setOwnPoint] = useState(point);

  //Update states on props
  useEffect( () => {
    setOwnPoint(point);
  }, [point]);

  function handleSubmit(){
    call('submit', onSubmit, ownPoint);
  }

  function handlePointChange(newPoint: Point){
    setOwnPoint(newPoint);
  }

  if( !isReady ){
    return <AppLoader />;
  }

  return (
    <ScrollView>
      <PointForm 
        point={ownPoint}
        errorMessages = {errorMessages}
        pointTypes = {pointTypes}
        onChange = {handlePointChange}
      />
      <View style={[formStyle.group, formStyle.leftPadding]} >
        <ButtonNormal 
          title='Thêm'
          onPress={handleSubmit}
          disabled={isSubmitting}
          loading={isSubmitting}
          buttonStyle={{minWidth: 100}}
        />
      </View>
    </ScrollView>
  );
}

export {AddPointScreen};