import React from 'react';
import {observer} from 'mobx-react-lite';
import {StyleSheet, View, Text, TouchableOpacity} from 'react-native';

interface Props{
  exercise: string;
  repsAndWeight: string;
  sets: string[];
  onSetPress: (index: number) => void;
}

const style = StyleSheet.create({
  card:{
    borderRadius: 3,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: {width: 2, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 3,
    flexDirection: 'column',
    padding: 10,
    marginBottom: 10,
  },
  topRow: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  topRowText: {
    fontSize: 16,
  },
  bottomRow: {
    display: "flex",
    flexDirection: 'row',
    justifyContent: "space-between",
    marginTop: 14,
  },
  circle: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#8FB299',
  },
  fadedBackground: {
    backgroundColor: '#B2A1A1'
  },
  grayText: {
    color: '#655252'
  },
  whiteText: {
    color: 'white'
  },
  circleText: {
    fontSize: 16,
  }
})

export const WorkoutCard: React.FC<Props> = observer( ({exercise, repsAndWeight, sets, onSetPress}) => {
  return (
    <View style={style.card}>
      <View style={style.topRow}>
        <Text style={style.topRowText}>{exercise}</Text>
        <Text style={style.topRowText}>{repsAndWeight}</Text>
      </View>
      <View style={style.bottomRow}>
        {sets.map( (set, index) => {
          if(set === 'x'){
            return (
              <View style={[style.circle, style.fadedBackground]} key={set + index} > 
                <Text style={[style.circleText, style.grayText]} >X</Text>
              </View>
            )
          }
          if(set===''){
            return (
              <TouchableOpacity onPress={() => {onSetPress(index)}} style={[style.circle, style.fadedBackground]} key={set + index} >
                <Text></Text>
              </TouchableOpacity>
            )
          }
          return (
            <TouchableOpacity onPress={() => {onSetPress(index)}} style={[style.circle]} key={set + index}>
              <Text style={style.circleText}>{set}</Text>
            </TouchableOpacity>
          )
        })}
      </View>
    </View>
  );
})