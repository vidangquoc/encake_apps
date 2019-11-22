import React from "react"
import {View} from "react-native";
import {StyleSheet} from 'react-native';
import {Routes} from './Routes';

const App = () => {
  return (
    <View style={style.container}>
      <View style={style.wrapper}>
        <Routes/>
      </View>
    </View>
  )
};

const style = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    height: '100%',
  },
  wrapper: {
    flex: 1,
    width: '100%',
    maxWidth: 425,
    //backgroundColor: "#F5FCFF",
  }
})

export default App;
export {App};