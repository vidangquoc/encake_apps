import React, {useState, useEffect} from 'react';
import {View} from 'react-native';
import {AppInput} from '../../common/app-input';
import {AppPicker} from '../../common/app-picker';
import {formStyle} from '../../styles/form.style';
import {Point} from '../../../models/point';
import {Example} from '../../../models/example';

interface Props{
  point?: Point;
  pointTypes?: any;
  errorMessages?: any;
  onChange?: (point: any) => void;
}

const PointForm: React.FC<Props> =({point = {} as Point, pointTypes={}, errorMessages = {}, onChange }) => {

  const [formData, setFormData] = useState(point);

  //Update states from props
  useEffect(() => {
    setFormData(point);
  }, [point]);

  function handleInputChange(inputName: string, inputValue: string){
    const newFormData = {...formData, [inputName]: inputValue} as Point;
    setFormData(newFormData);
    onChange(newFormData);
  }

  function handleExampleChange(inputName: string, inputValue: string){
    const example = {...(formData.mainExample || {}),[inputName]: inputValue}
    const newFormData = {...formData, mainExample: example} as Point;
    setFormData(newFormData);
    onChange(newFormData);
  }

  const errors = errorMessages;
  const example = point.mainExample || {} as Example;
  
  return (
    <View>
      <View style={[formStyle.group]}>
        <AppInput
          requiredLabel="Từ"
          errorMessage={errors.content} 
          value={formData.content} 
          onChangeText={(val) => {handleInputChange('content', val)}} 
        />        
      </View>
      <View style={[formStyle.group]} >
        <AppInput 
          label="Tách Từ" 
          value={formData.splitContent} 
          onChangeText={(val) => {handleInputChange('splitContent', val)}} 
        />
      </View>
      <View style={[formStyle.group]} >
        <AppPicker 
          requiredLabel="Từ Loại"
          blankItemLabel = " "
          errorMessage = {errors.pointType}
          selectedValue={formData.pointType}
          options={pointTypes}
          onValueChange={(val) => { {handleInputChange('pointType', val)} }} 
        />
      </View>
      <View style={[formStyle.group]} >
        <AppInput 
          label="Phiên Âm" 
          value={formData.pronunciation} 
          onChangeText={(val) => {handleInputChange('pronunciation', val)}} 
        />
      </View>
      <View style={[formStyle.group]} >
        <AppInput 
          requiredLabel="Nghĩa Tiếng Việt"
          errorMessage = {errors.meaning}
          value={formData.meaning} 
          onChangeText={(val) => {handleInputChange('meaning', val)}} 
        />
      </View>
      <View style={[formStyle.group]} >
        <AppInput 
          requiredLabel="Ví Dụ" 
          errorMessage = {errors.mainExampleContent}
          value={example.content} 
          onChangeText={(val) => {handleExampleChange('content', val)}} 
        />
      </View>
      <View style={[formStyle.group]} >
        <AppInput 
          requiredLabel="Dịch Ví Dụ" 
          errorMessage = {errors.mainExampleMeaning}
          value={example.meaning} 
          onChangeText={(val) => {handleExampleChange('meaning', val)}} 
        />
      </View>
    </View>
  );
}

export {PointForm};