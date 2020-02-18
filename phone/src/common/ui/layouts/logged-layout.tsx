import React, {Fragment} from 'react';
import {SafeAreaView, View, StyleSheet, TouchableOpacity} from 'react-native';
import {Header, Icon} from 'react-native-elements';
import {AppLoader} from '../../ui/common/app-loader';
import {AppErrorBoundary} from '../../ui/layouts/app-error-boundary';

interface LoggedLayoutProps{
  isLoggingOut: boolean;
  isAuthenticationChecked: boolean;
  onIconPress?: (path: string) => void;
  onLogout?: () => void;
}

export const LoggedLayout: React.FC<LoggedLayoutProps> = ({onIconPress, onLogout, isLoggingOut, isAuthenticationChecked, children}) => {

  if(!isAuthenticationChecked || isLoggingOut){
    return <AppLoader/>
  }

  return (
    <SafeAreaView style={style.container}>
      <Header>
        <View style={style.headerSegment}>
          <HeaderItem onPress={ () => { onIconPress('/')} } iconName='home' extraStyle={style.headerItemLeft} />
          <HeaderItem onPress={ () => { onIconPress('/point-list')} } iconName='book' iconType='font-awesome' />
          <HeaderItem onPress={ () => { onIconPress('/friends')} } iconName='people' />
          <HeaderItem onPress={ () => { onIconPress('/profile')} } iconName='person' />
        </View>
        <Fragment/>
        <View style={style.headerSegment}>
          <HeaderItem onPress={onLogout} iconName='md-log-out' iconType='ionicon' extraStyle={style.headerItemRight} />
        </View>
      </Header>
      <View style={style.mainContent}>
        <AppErrorBoundary>
          {children}
        </AppErrorBoundary>
      </View>
    </SafeAreaView>
  );
}

interface HeaderItemProps{
  onPress: () => void;
  iconName: string; 
  iconType?: string;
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
    display: 'flex',
    flex: 1,
  },
  mainContent: {
    flex: 1,
  },
  headerSegment:{
    display: "flex",
    flexDirection: "row"
  },
  headerItem: {
    paddingHorizontal: 10,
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
