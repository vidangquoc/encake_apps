import React from 'react';
import {SafeAreaView, View, Text, StyleSheet} from 'react-native';
import {SideMenu} from './SideMenu';
import {Header} from 'react-native-elements';

interface Props{}

export const LoggedLayout: React.FC<Props> = () => {
  return (
    <SafeAreaView style={style.container}>
      <View style={style.sideMenu}>
      <Header
  leftComponent={{ icon: 'menu', color: '#fff' }}
  centerComponent={{ text: 'MY TITLE', style: { color: '#fff' } }}
  rightComponent={{ icon: 'home', color: '#fff' }}
/>
        <SideMenu />
      </View>
      <View style={style.mainContent}>
        <Text>Main Content</Text>
      </View>
    </SafeAreaView>
  );
}

const style = StyleSheet.create({
  container: {
    display: 'flex',
    flex: 1,
    flexDirection: 'row',
    width: '100%'
  },
  sideMenu: {
    borderColor: 'green',
    borderWidth: 1,
    minWidth: 100,
  },
  mainContent: {
    display: "flex",
    flex: 1,
    borderColor: 'blue',
    borderWidth: 1,
  }
})
