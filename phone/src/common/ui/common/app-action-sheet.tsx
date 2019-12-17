import React, {Fragment, useState, useEffect} from 'react';
import {View, Text, StyleSheet, BackHandler} from 'react-native';
import {Button, Divider} from 'react-native-elements';

interface ActionSheetItemProps {
  onPress?: () => void;
  title?: string;
  textColor?: string;
  iconName?: string;
  iconSize?: number;
  iconColor?: string;
}

interface ActionSheetProps{
  open: boolean;
  items: ActionSheetItemProps [];
  cancelItem: ActionSheetItemProps;
  textColor?: string;
  iconSize?: number;
  iconColor?: string;
  onClose: () => void,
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
    <View style={style.container}  >
      <View style={style.sheet}>
        <View style={style.items}>
          {items.map( (item, i) => {
            const buttonStyle: any[] = [style.item];
            if(i === 0){
              buttonStyle.push(style.firstItem);
            }
            if(i === items.length - 1){
              buttonStyle.push(style.lastItem);
            }
            const icon = item.iconName ? {
              name: item.iconName, 
              size: item.iconSize || iconSize, 
              color: item.iconColor || iconColor
            } : null;
            return(
              <Fragment key={i}>
                <Button 
                  icon={icon}
                  buttonStyle={buttonStyle} 
                  title={item.title || ''} 
                  titleStyle={{color: item.textColor || textColor}} 
                  onPress={() => {close(); item.onPress();}} 
                />
                {i < items.length - 1 &&
                  <Divider />
                }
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
    </View>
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
    height: '100%',
    backgroundColor: 'rgba(0,0,0,0.1)', //needsOffscreenAlphaCompositing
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
    paddingLeft: 10,
    justifyContent: 'flex-start',
    backgroundColor: 'white',
    minHeight: 60,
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
    //backgroundColor: 'yellow',
    paddingHorizontal: 14,
  }
})