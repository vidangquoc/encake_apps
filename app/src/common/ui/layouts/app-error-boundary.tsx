import React, {useContext, Fragment} from 'react';
import {View, Text} from 'react-native';
import {StyleSheet} from 'react-native';
import {Icon, Button} from 'react-native-elements';
import {useHistory} from 'react-router';
//import {AppRootController} from '../../controllers';
import {functionCallerService as caller} from '../../services/function-caller.service';
//import {eventManager, functionCaller} from '../../common';

class AppErrorBoundary extends React.Component{
  state = {
    hasError: false
  };

  componentDidCatch(error, info) {
    //TODO: log error
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  render(){
    if(!this.state.hasError){
      return <Fragment>{this.props.children}</Fragment>
      //return this.props.children || <span></span>;
    }
    //const call = functionCaller.setCallerName('error-boundary');
    return (
      <View style={style.errorBoundary}>
        <Text>Có lỗi</Text>
        <Icon name='emoticon-sad-outline' type='material-community' size={52} />
        <ReloadButton />
      </View>
    );

  }
}

const ReloadButton = () => {
  const call = caller.setCallerName('error-boundary');

  const history = useHistory();
  const reload = () => {
    history.go(0);
  }
  
  return <Button title='Tải Lại' onPress={ () => {
    call('reload', () => { reload() } )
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