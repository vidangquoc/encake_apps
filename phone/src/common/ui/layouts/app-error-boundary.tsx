import React, {Fragment} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {ButtonNormal} from '../common/app-buttons';
import {functionCallerService as functionCaller} from '../../services/function-caller.service';
import {eventManager} from '../../services/event-manager';

class AppErrorBoundary extends React.Component{

  state = {
    hasError: false
  };

  componentDidCatch(error, info) {
    //TODO: log error
    eventManager.emitGlobal('LOG_ERROR', {error, info});
    this.setState({hasError: true});
  }

  /*
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  */

  render(){
    if(!this.state.hasError){
      return <Fragment>{this.props.children}</Fragment>
    }
    return (
      <View style={style.errorBoundary}>
        <Text>Có lỗi</Text>
        <ReloadButton onPress={() => {this.setState({hasError: false});}} />
      </View>
    );
  }
}

const ReloadButton = ({onPress}) => {
  const call = functionCaller.setCallerName('error-boundary');
  return <ButtonNormal title='Tải Lại' onPress={ () => {
    call('reload', onPress)
  } }/>
}

const style = StyleSheet.create({
  errorBoundary: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  }
})

export {AppErrorBoundary};