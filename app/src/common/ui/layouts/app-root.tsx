import React, {useEffect, useState, useCallback, useContext} from 'react';
//import {useHistory, useLocation, Router} from 'react-router';
import {SafeAreaView, View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {observer} from 'mobx-react-lite';
import {AppRootStoreContext} from '../../stores/app-root.store';
import { ThemeContext } from 'react-native-elements';

export const AppRoot: React.FC = observer( ({children}) => {
  
  const store = useContext(AppRootStoreContext)
  
  const logError = useCallback(({error, info}) => {
    console.log(error);
    console.log(info);
  }, [])

  const handleRouteChange = useCallback((/*location, action*/)=>{
    hideToast();
  }, []);

  /*
  const history = useHistory();
  const reload = useCallback( () => {
    history.go(0);
  }, [history])

  useEffect(() => {
    history.listen(handleRouteChange)
  }, [history, handleRouteChange]);
  */

  return (
    <SafeAreaView style={style.root}>
      <Toast 
        isOpen={store.isToastOpen}
        message={store.toastMessage}
        onClose={store.closeToast}
        duration={store.toastDuration}
        color = {store.toastColor}
      />
        {children}
    </SafeAreaView>
  );
})

type colors = 'primary' | 'secondary' | 'success' | 'error' | 'warning';
interface ToastProps{
  isOpen?: boolean;
  message: string;
  duration: number;
  color: colors;
  onClose: () => void;
}

const Toast:React.FC<ToastProps> = ({isOpen = false, message='', duration = 0, color = 'primary', onClose}) => {

  const [timeOutId, setTimeOutId] = useState(null);

  const { theme } = useContext(ThemeContext);

  useEffect( () => {
    let timeOutId = null;
    if(duration !== 0){
      timeOutId = setTimeout(onClose, duration);
    }
    return () => {
      clearTimeout(timeOutId);
    }
  }, []);

  if(duration !== 0){
    if(timeOutId) clearTimeout(timeOutId);
    setTimeOutId( setTimeout(onClose, duration) );
  }

  if(!isOpen){
    return null;
  }

  return (
    <View style={style.toastContainer}>
      <View style={[style.toastContent, {backgroundColor: theme.colors[color]}]}>
        <Text style={style.toastText}>{message}</Text>
        <TouchableOpacity onPress={onClose}>
          <Text style={style.toastText}>X</Text>
        </TouchableOpacity>
      </View>
    </View>
  ) 
}

const style = StyleSheet.create({
  root: {
    flex: 1,
  },
  toastContainer: {
    position: 'absolute',
    flex: 1,
    width: '100%',
    backgroundColor: 'transparent',
    padding: 5,
    zIndex: 1000,
  },

  toastContent: {
    flex: 1,
    borderRadius: 5,
    paddingVertical: 14,
    paddingHorizontal: 16,
    shadowColor: 'black',
    shadowRadius: 10,
    shadowOpacity: 1,
    backgroundColor: 'white',
    flexDirection: 'row',
    justifyContent: 'space-between',
    //borderWidth: 1,
    //borderColor: 'green',
    //alignItems: 'center',
  },
  toastText: {
    color: 'white'
  }

})
