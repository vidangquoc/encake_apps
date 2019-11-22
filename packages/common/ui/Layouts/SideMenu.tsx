import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const PATHS = [
  {
    title: 'Review Day la dung de review', 
    path: '/review'
  },
  {
    title: 'Pizza', 
    path: '/review'
  },
];

interface ItemProps{
  title: string,
  path: string,
}

const Item: React.FC<ItemProps> = ({title, path}) => {
  return (
    <TouchableOpacity style={styles.item}>
      <Text style={styles.title}>{title} : {path}</Text>
    </TouchableOpacity>
  );
}

export const SideMenu:React.FC = () => {
  return (
    <View style={styles.container}>
      {PATHS.map( ({title, path}) => {
        return <Item path={path} title={title}/>
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginHorizontal: 8,
  },
  item: {
    marginVertical: 8,
  },
  title: {
    fontSize: 16,
  },
});