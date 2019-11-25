import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import {StyleSheet} from 'react-native';

interface Props{
  onXPress: () => void;
  currentTime: string;
  percent: number;
}

const style = StyleSheet.create({
  container: {
    height: 50,
    width: '100%',
    backgroundColor: '#486550',
    display: "flex",
    flexDirection: 'column',
  },
  row: {
    display: "flex",
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  line: {
    height: 3,
    backgroundColor: '#B2A1A1'
  },
  x: {
    color: '#fff',
    fontSize: 30,
  },
  timeText: {
    color: '#fff',
    fontSize: 18,
  }
})

export const WorkoutTimer: React.FC<Props> = ({onXPress, currentTime, percent}) => {
  return (
    <View style={style.container}>
      <View style={[style.line, {width: `${percent}%`}]}></View>
      <View style={style.row}>
        <Text style={style.timeText}>Time: {currentTime}</Text>
        <TouchableOpacity onPress={onXPress}>
          <Text style={style.x}>x</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}