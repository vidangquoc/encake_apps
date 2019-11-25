import React, {useRef, forwardRef} from 'react';
import { PropTypes } from 'prop-types';
import {IonRow, IonItem, IonLabel, IonSelect} from '@ionic/react';
import {AppForm, AppInput} from '../';

function PointForm(props){

  const idRef = useRef();
  const contentRef = useRef();
  const pointTypeRef = useRef();
  const pronunciationRef = useRef();
  const meaningInEnglishRef = useRef();
  const meaningRef = useRef();
  const exampleContentRef = useRef();
  const exampleMeaningRef = useRef();

  function handleSubmit(event){
    event.preventDefault();
    props.onSubmit({
      id: idRef.current.value,
      content: contentRef.current.value,
      pointType: pointTypeRef.current.value,
      pronunciation: pronunciationRef.current.value,
      meaningInEnglish: meaningInEnglishRef.current.value,
      meaning: meaningRef.current.value,
      mainExample:{
        content: exampleContentRef.current.value,
        meaning: exampleMeaningRef.current.value
      }
    });
  }

  function handleInputChange(event){
    const inputName = event.target.name;
    props.onInputChange({inputName});
  }

  const errors = props.errorMessages || {};
  const point = props.point;
  let example = point.mainExample || {};
  
  return (
  <AppForm onSubmit={handleSubmit} noValidate>
    <input ref={idRef} type='hidden' value={point.id} />
    <InputField ref={contentRef} name="content" defaultValue={point.content} errorMessage = {errors.content} onIonChange={handleInputChange} label="Từ" isRequired={true} />
    <InputField name="splitContent" defaultValue={point.splitContent} label="Tách Từ"/>
    <IonItem>
      <IonLabel position="floating">Từ Loại <span className='required-asterisk'> *</span></IonLabel>
      <IonSelect ref={pointTypeRef} onIonChange={handleInputChange} name="pointType" defaultValue={point.pointType} okText="Chọn" cancelText="Hủy" >
        {pointTypeOptions(props.pointTypes || {}, point.pointType)}
      </IonSelect>
    </IonItem>
    {errors.pointType && 
      <div className="error-message ion-padding-start" >{errors.pointType}</div>
    }
    <InputField ref={pronunciationRef} name="pronunciation" defaultValue={point.pronunciation} label="Phiên Âm"/>
    <InputField ref={meaningInEnglishRef} name="meaningInEnglish" defaultValue={point.meaningInEnglish} label="Nghĩa Tiếng Anh" />
    <InputField ref={meaningRef} name="meaning" defaultValue={point.meaning} onIonChange={handleInputChange} label="Nghĩa Tiếng Việt" isRequired={true} errorMessage = {errors.meaning}  />
    <InputField ref={exampleContentRef} name="mainExampleContent" defaultValue={example.content} onIonChange={handleInputChange} label="Ví Dụ"isRequired={true} errorMessage = {errors.mainExampleContent} />
    <InputField ref={exampleMeaningRef} name="mainExampleMeaning" defaultValue={example.meaning} onIonChange={handleInputChange} label="Dịch Ví Dụ" isRequired={true} errorMessage = {errors.mainExampleMeaning} />
    <IonRow className="ion-padding-top" align-items-center="center" >
      {props.children}
    </IonRow>
  </AppForm>
  );
}

const InputField = forwardRef((props, ref) => {
  const isRequired = props.isRequired || false;
  return (
    <div>
      <IonItem>
        <IonLabel position="floating">{props.label}{isRequired && <span className='required-asterisk'> *</span>}</IonLabel>
        <AppInput ref={ref} onIonChange={props.onIonChange} name={props.name} defaultValue={props.defaultValue} type="text"></AppInput>
      </IonItem>
      {props.errorMessage &&
        <div className="error-message ion-padding-start" >{props.errorMessage}</div>
      }
    </div>
  );
});

function pointTypeOptions(pointTypes, selectedValue){
  let options = [];
  for(let key in pointTypes){
    options.push(<ion-select-option key={key} value={key} selected={key === selectedValue} >{pointTypes[key]}</ion-select-option>)
  }
  return options;
}

PointForm.propTypes = {
  errorMessages: PropTypes.object.isRequired,
  pointTypes: PropTypes.object.isRequired,
  point: PropTypes.object.isRequired,
  onSubmit: PropTypes.func.isRequired,
  onInputChange: PropTypes.func.isRequired,
}

export {PointForm};