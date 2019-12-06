import React, {useState} from 'react';
import {ScrollView, View} from 'react-native';
import {functionCallerService} from '../../../services/function-caller.service';
import {PointForm} from './point-form';
import {Point} from '../../../models/point';
import {AppLoader} from '../../common/app-loader';
import {ButtonNormal} from '../../common/app-buttons';
import {formStyle} from '../../styles/form.style';

interface AddPointProps{
  errorMessages?: any;
  pointTypes?: any;
  isReady?: boolean;
  isSubmitting?: boolean;
  onSubmit?: (point: Point) => void;
  //onBackButtonClick?: () => void;
}

const AddPoint: React.FC<AddPointProps> = ({
  errorMessages = {}, 
  pointTypes = {}, 
  isReady, 
  isSubmitting, 
  onSubmit, 
  //onBackButtonClick
}) => {
  
  const call = functionCallerService.setCallerName('add-point-ui');
  const [point, setPoint] = useState({} as Point)
  
  /*
  function handleBackButtonClick(){
    call('back-button-click', onBackButtonClick);
  }
  */

  function handleSubmit(){
    call('submit', onSubmit, point);
  }

  function handlePointChange(newPoint: Point){
    setPoint(newPoint);
  }

  if( !isReady ){
    return <AppLoader />;
  }

  return (
    <ScrollView>
      <PointForm 
        point={point}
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

export {AddPoint};