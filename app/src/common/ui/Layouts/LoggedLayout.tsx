import React, {Fragment} from 'react';
import {SafeAreaView, View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {Header, Icon} from 'react-native-elements';

interface LoggedLayoutProps{
  onIconPress: (path: string) => void;
  onLogout: () => void;
}

export const LoggedLayout: React.FC<LoggedLayoutProps> = ({onIconPress, children}) => {
  return (
    <SafeAreaView style={style.container}>
      <Header>
        <View style={style.headerSegment}>
          <HeaderItem onPress={ () => { onIconPress('/')} } iconName='home' extraStyle={style.headerItemLeft} />
          <HeaderItem onPress={ () => { onIconPress('/point-list')} } iconName='book' iconType='font-awesome' />
          <HeaderItem onPress={ () => { onIconPress('/profile')} } iconName='person' />
        </View>
        <Fragment/>
        <View style={style.headerSegment}>
          <HeaderItem onPress={ () => { onIconPress('/logout')} } iconName='md-log-out' iconType='ionicon' extraStyle={style.headerItemRight} />
        </View>
      </Header>
      <View style={style.mainContent}>
        {children}
      </View>
    </SafeAreaView>
  );
}

interface HeaderItemProps{
  onPress: () => void;
  iconName: string; 
  iconType?: string,
  extraStyle?: object;
}

const HeaderItem: React.FC<HeaderItemProps> = ({onPress, iconName, iconType, extraStyle = {}}) => {
  return (
    <TouchableOpacity onPress={onPress} style={[style.headerItem, extraStyle]} >
      <Icon name={iconName} type={iconType} iconStyle={style.icon} />
    </TouchableOpacity>
  )
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
  },
  mainContent: {
    flex: 1,
  },
  headerSegment:{
    display: "flex",
    flexDirection: "row"
  },
  headerItem: {
    paddingHorizontal: 8,
  },
  headerItemRight: {
    paddingRight: 0
  },
  headerItemLeft: {
    paddingLeft: 0
  },
  icon: {
    color: '#fff'
  },
})
