import React from 'react';
import {View, Text, StyleSheet} from "react-native";

const App = () => {
  
  return (
    <View style={styles.container}>
      <Text style={[styles.blueItem, {zIndex: 100}]}>
        <Text>zIndex: 100</Text>
      </Text>
      <Text style={[styles.greenItem, {zIndex: 2}]}>
        <Text>zIndex: 2</Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 20,
  },
  blueItem: {
    position: 'absolute',
    backgroundColor: 'blue',
    height: 50,
  },
  greenItem: {
    backgroundColor: 'green',
    height: 50,
    width: 50,
    position: 'relative',
  },
});