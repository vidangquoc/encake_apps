import React, { useContext } from "react"
import {View, Text, StyleSheet, Button, ScrollView} from "react-native";
//import {Routes} from './Routes';

import {AppLoader} from './ui';
import {AppRoot} from './ui';
import {Router, Route} from './ui';
//import {RegisterScreen} from './ui';
import {RegisterScreen} from './ui/screens/register.screen';
//console.log(RegisterScreen);

/*
import {appRootController} from './controllers';
const Com1 = () => { 
  const appRootCtl = useContext(appRootController);
  return (
    <ScrollView>
      <Text>Com1</Text>
      <View style={{width: '100%', height: 2000, backgroundColor: 'red'}} >
        <Text>Content</Text>
      </View>
      <Button title = "Show Toast" onPress={() => {appRootCtl.openToast( {message: 'Hello' }) }} />
    </ScrollView>)
  }
*/

const Com2 = () => { return <View><Text>Com23</Text></View>}

const App = () => {
  
  return (
    <Router>
      <AppRoot>
        <Route path='/' component={RegisterScreen} />
      </AppRoot>
    </Router>
  )

  /*

  return (
    <View>
      <AppLoader />
    </View>
  )
*/
  /*
  return (
    <View>
      <Text>ABC</Text>
    </View>
  )
  
  return (
    <AppRoot>
      <Router>
        <RegisterScreenHoc />
      </Router>
    </AppRoot>
  );
  */
}

/*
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
*/

export {App};