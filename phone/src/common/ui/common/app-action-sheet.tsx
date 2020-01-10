import React, {Fragment, useState, useEffect} from 'react';
import {TouchableOpacity, View, StyleSheet, BackHandler} from 'react-native';
import {Button} from 'react-native-elements';
import { Colors } from '../styles/colors';

interface ActionSheetItemProps {
  title?: string;
  textColor?: string;
  iconName?: string;
  iconType?: string;
  iconSize?: number;
  iconColor?: string;
  disabled?: boolean;
  onPress?: () => void;
}

interface ActionSheetProps{
  open: boolean;
  items: ActionSheetItemProps [];
  cancelItem: ActionSheetItemProps;
  textColor?: string;
  iconSize?: number;
  iconColor?: string;
  onClose: () => void;
}

export const AppActionSheet: React.FC<ActionSheetProps> = ({open, items, cancelItem = {}, textColor = 'black', iconColor = 'black', iconSize = 30, onClose}) => {

  const [isOpen, setIsOpen] = useState(open);

  const close = () => {
    setIsOpen(false);
    onClose();
  }

  useEffect(() => {
    setIsOpen(open);
  }, [open]);

  useEffect(() => {

    const handler = () => {
      if(isOpen){
        close();
        return true;
      }
      return false;
    };

    BackHandler.addEventListener('hardwareBackPress', handler);

    return () => {
      BackHandler.removeEventListener('hardwareBackPress', handler);
    }
  })

  if(!isOpen){
    return null;
  }

  const iconCancel = cancelItem.iconName ? {
    name: cancelItem.iconName, 
    size: cancelItem.iconSize || iconSize, 
    color: cancelItem.iconColor || iconColor
  } : null;

  return (
    <TouchableOpacity style={style.container} onPress={ () => { close(); onClose(); }}  >
      <View style={style.sheet}>
        <View style={style.items}>
          {items.map( (item: ActionSheetItemProps, i) => {
            const buttonStyle: any[] = [style.item];
            if(item.disabled){
              buttonStyle.push({backgroundColor: Colors.light});
            }
            if(i === 0){
              buttonStyle.push(style.firstItem);
              buttonStyle.push(style.itemBottomBorder);
            } else if(i === items.length - 1){
              buttonStyle.push(style.lastItem);
            } else{
              buttonStyle.push(style.itemBottomBorder);
            }
            const icon = item.iconName ? {
              name: item.iconName,
              type: item.iconType,
              size: item.iconSize || iconSize, 
              color: item.iconColor || iconColor
            } : null;
            return(
              <Fragment key={i}>
                <Button 
                  icon={icon}
                  iconContainerStyle = {style.icon}
                  buttonStyle={buttonStyle} 
                  title={item.title || ''} 
                  titleStyle={{color: item.textColor || textColor}} 
                  onPress={(event) => { 
                    event.stopPropagation();
                    if(!item.disabled){
                      close(); 
                      item.onPress();
                    }
                  }} 
                />
              </Fragment>
            );
          })}
        </View>
        <Button 
          icon={iconCancel}
          iconContainerStyle = {style.icon}
          buttonStyle={[style.item, style.cancel]} 
          title={cancelItem.title || ''} 
          titleStyle={{color: cancelItem.textColor || textColor }} 
          onPress={close} 
        />
      </View>
    </TouchableOpacity>
  );
}

const style = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    display: 'flex',
    flexDirection: 'column-reverse',
    alignItems: 'center',
    width: '100%',
    height: 2000,
    backgroundColor: 'rgba(0,0,0,0.7)', //needsOffscreenAlphaCompositing
  },  
  sheet: {
    width: '100%',
    maxWidth: 500,
    padding: 10,
  },
  items: {
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: 'white',
  },
  item: {
    borderWidth: 0,    
    padding: 0,
    paddingLeft: 15,
    justifyContent: 'flex-start',
    backgroundColor: 'white',
    minHeight: 60,
  },
  itemBottomBorder: {
    borderBottomWidth: 0.5,
    borderBottomColor: 'lightgray',
  },
  firstItem: {
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  lastItem: {
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
  },
  cancel: {
    borderRadius: 10,
    opacity: 1,
  },
  icon: {
    width: 42,
    display: 'flex',
    flexDirection: 'row'
  }
})