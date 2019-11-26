import React, {useEffect, useContext} from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {ThemeContext} from 'react-native-elements';

type colors = 'primary' | 'secondary' | 'success' | 'error' | 'warning';
interface ToastProps{
  isOpen?: boolean;
  message: string;
  duration: number;
  color: colors;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({isOpen = false, message='', duration = 0, color = 'primary', onClose}) => {

  const { theme } = useContext(ThemeContext);

  useEffect( () => {
    let timeOutId = null;
    if(duration !== 0){
      timeOutId = setTimeout(onClose, duration);
    }
    return () => {
      clearTimeout(timeOutId);
    }
  });

  if(!isOpen){
    return null;
  }

  return (
    <View style={style.toastContainer}>
      <View style={[style.toastContent, {backgroundColor: theme.colors[color]}]}>
        <Text style={style.toastText}>{message}</Text>
        <TouchableOpacity onPress={onClose} style={style.toastClose}>
          <Text style={style.toastText}>X</Text>
        </TouchableOpacity>
      </View>
    </View>
  ) 
}

const style = StyleSheet.create({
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
    paddingVertical: 0,
    paddingLeft: 16,
    shadowColor: 'black',
    shadowRadius: 10,
    shadowOpacity: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  toastText: {
    color: 'white'
  },
  toastClose: {
    minWidth: 44,
    minHeight: 44,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  }
})

