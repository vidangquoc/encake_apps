import React, {useState, useEffect} from 'react';
import {StyleSheet} from 'react-native';
import {functionCallerService} from '../../../services/function-caller.service';
import {View, ScrollView} from 'react-native';
import {AppInput} from '../../common/app-input';
import {AppLoader} from '../../common/app-loader';
import {ButtonNormal} from '../../common/app-buttons';
import {AppPicker} from '../../common/app-picker';
import {formStyle} from '../../styles/form.style';
import {Point} from '../../../models/point';
import {Example} from '../../../models/example';
import { Colors } from '../../styles/colors';

interface Props{
  mode: string;
  point: Point;
  pointTypes: any;
  errorMessages: any;
  isReady: boolean;
  isSubmitting: boolean;
  onSubmit: (point: Point) => void;
  onBackButtoPress: () => void;
}

const PointForm: React.FC<Props> =({mode, point, pointTypes, errorMessages, isReady, isSubmitting, onSubmit, onBackButtoPress}) => {

  const [ownPoint, setOwnPoint] = useState(point);
  const [errors, setErrors] = useState(errorMessages);
  const call = functionCallerService.setCallerName(mode === 'edit' ? 'edit-point-ui' : 'add-point-ui');

  //Update states from props
  useEffect(() => {
    setOwnPoint(point);
  }, [point]);
  useEffect(() => {
    setErrors(errorMessages);
  }, [errorMessages]);
  //
  function handleInputChange(inputName: string, inputValue: string){
    const newFormData = {...ownPoint, [inputName]: inputValue} as Point;
    setOwnPoint(newFormData);
    setErrors({...errors, [inputName]: null})
  }

  function handleExampleChange(inputName: string, inputValue: string){
    const example = {...(ownPoint.mainExample || {}),[inputName]: inputValue}
    const newFormData = {...ownPoint, mainExample: example} as Point;
    setOwnPoint(newFormData);
    setErrors({...errors, ['mainExample.'+inputName]: null})
  }

  function handleSubmit(){
    call('submit', onSubmit, ownPoint);
  }

  const example = ownPoint.mainExample || {} as Example;
  
  if( !isReady ){
    return <AppLoader />;
  }

  return (
    <ScrollView >
      <View style={style.container}>
        <View style={[formStyle.group]}>
          <AppInput
            requiredLabel="Từ"
            errorMessage={errors.content} 
            value={ownPoint.content} 
            onChangeText={(val) => {handleInputChange('content', val)}} 
          />        
        </View>
        <View style={[formStyle.group]} >
          <AppInput 
            label="Tách Từ" 
            value={ownPoint.splitContent} 
            onChangeText={(val) => {handleInputChange('splitContent', val)}} 
          />
        </View>
        <View style={[formStyle.group]} >
          <AppPicker 
            requiredLabel="Từ Loại"
            blankItemLabel = " "
            errorMessage = {errors.pointType}
            selectedValue={ownPoint.pointType}
            options={pointTypes}
            onValueChange={(val) => { {handleInputChange('pointType', val)} }} 
          />
        </View>
        <View style={[formStyle.group]} >
          <AppInput 
            label="Phiên Âm" 
            value={ownPoint.pronunciation} 
            onChangeText={(val) => {handleInputChange('pronunciation', val)}} 
          />
        </View>
        <View style={[formStyle.group]} >
          <AppInput 
            label="Nghĩa Tiếng Anh"
            value={ownPoint.meaningInEnglish} 
            onChangeText={(val) => {handleInputChange('meaningInEnglish', val)}} 
          />
        </View>
        <View style={[formStyle.group]} >
          <AppInput 
            requiredLabel="Nghĩa Tiếng Việt"
            errorMessage = {errors.meaning}
            value={ownPoint.meaning} 
            onChangeText={(val) => {handleInputChange('meaning', val)}} 
          />
        </View>
        <View style={[formStyle.group]} >
          <AppInput 
            requiredLabel="Ví Dụ" 
            errorMessage = {errors['mainExample.content']}
            value={example.content} 
            onChangeText={(val) => {handleExampleChange('content', val)}} 
          />
        </View>
        <View style={[formStyle.group]} >
          <AppInput 
            requiredLabel="Dịch Ví Dụ" 
            errorMessage = {errors['mainExample.meaning']}
            value={example.meaning} 
            onChangeText={(val) => {handleExampleChange('meaning', val)}} 
          />
        </View>
        <View style={[formStyle.group, formStyle.leftPadding]} >
          <ButtonNormal 
            title={mode === 'edit' ? 'Cập Nhật' : 'Lưu'}
            onPress={handleSubmit}
            disabled={isSubmitting}
            loading={isSubmitting}
            buttonStyle={{minWidth: 100}}
          />
          <ButtonNormal
            onPress={onBackButtoPress}
            color = {Colors.light}
            buttonStyle = {style.backButton}
            icon={{name: 'arrow-back', color: Colors.lightContrast}}
          />
        </View>
      </View>
    </ScrollView>
  );
}

const style = StyleSheet.create({
  container: {
    paddingBottom: 10
  },
  backButton: {
    marginLeft: 10,
  }
})

export {PointForm};