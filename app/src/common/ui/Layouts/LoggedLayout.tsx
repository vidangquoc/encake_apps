import React, {Fragment} from 'react';
import {SafeAreaView, View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {SideMenu} from './SideMenu';
import {Header, Icon} from 'react-native-elements';

interface Props{
  onIconPress: (path: string) => void;
}

export const LoggedLayout: React.FC<Props> = ({onIconPress, children}) => {
  const iconColor = '#fff';
  return (
    <SafeAreaView style={style.container}>
      <Header>
        <View style={style.headerSegmentContainer}>
          <TouchableOpacity onPress={ () => {onIconPress('/')}} style={[style.iconContainer, style.iconContainerLeft]} >
            <Icon name='home' iconStyle={style.icon} />
          </TouchableOpacity>
          <TouchableOpacity onPress={ () => {onIconPress('/')}} style={[style.iconContainer, style.iconContainerLeft]} >
            <Icon name='md-book' type='ionicon' iconStyle={style.icon} />
          </TouchableOpacity>
        </View>

        <Fragment>
        </Fragment>

        <View style={style.headerSegmentContainer}>
          <TouchableOpacity onPress={ () => {onIconPress('/menu')}} style={[style.iconContainer, style.iconContainerRight]} >
            <Icon name='menu' iconStyle={style.icon} />
          </TouchableOpacity>
        </View>

      </Header>
      
      <View style={style.mainContent}>
        {children}
      </View>
    </SafeAreaView>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
  },
  mainContent: {
    flex: 1,
  },
  headerSegmentContainer:{
    display: "flex",
    flexDirection: "row"
  },
  iconContainer: {
    paddingHorizontal: 8,
  },
  iconContainerRight: {
    paddingRight: 0
  },
  iconContainerLeft: {
    paddingLeft: 0
  },
  icon: {
    color: '#fff'
  },
})
