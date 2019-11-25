import React from 'react';
import {IonIcon} from '@ionic/react';
import {sad} from 'ionicons/icons';
import {eventManager, functionCaller} from '../../common';
import {AppButton} from '../../ui';

class AppErrorBoundary extends React.Component{

  constructor(props){
    super(props);
    this.state = {
      hasError: false
    }
  }

  componentDidCatch(error, info) {
    eventManager.emitGlobal('LOG_ERROR', {error, info})
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  render(){
    if(!this.state.hasError){
      return this.props.children || <span></span>;
    }

    const call = functionCaller.setCallerName('error-boundary');

    return (
      <div className='full-height error-boundary' >
        <IonIcon icon={sad} />
        <span className='danger'>Có lỗi</span> <br/>
        <AppButton onClick={()=>{ call('reload', () => { eventManager.emitGlobal('RELOAD') } ) }}>Tải Lại</AppButton>
      </div>
    );
  }

}

export {AppErrorBoundary};