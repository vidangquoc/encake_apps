import React, {useContext} from 'react';
import {observer} from 'mobx-react-lite';
import {View} from 'react-native';
import {WorkoutCard} from '../ui/WorkoutCard';
import {StyleSheet} from 'react-native';
import {RootStoreContext} from '../stores/RootStore';
import {WorkoutTimer} from '../ui/WorkoutTimer';

const style = StyleSheet.create({
  container: {
    display: 'flex',
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  cards: {
    padding: 10,
    backgroundColor: '#fafafa',
  }
})

export const CurrentWorkout: React.FC = observer( () => {
  const rootStore = useContext(RootStoreContext)

  return (
    <View style={style.container}>
      <View style={[style.cards]}>
        {rootStore.workoutStore.currentExercises.map( (e) => {
          return <WorkoutCard 
            onSetPress = {(setIndex) => {
              rootStore.workoutTimerStore.startTimer();
              const v = e.sets[setIndex];
              let newValue: string;
              if(v === ''){
                newValue = `${e.reps}`
              }else if(v === '0'){
                newValue = ''
              }else{
                newValue = `${parseInt(v) - 1}`
              }
              e.sets[setIndex] = newValue;
            }}
            key={e.exercise} 
            exercise={e.exercise}
            repsAndWeight={`${e.numSets}x${e.reps} ${e.weight}`}
            sets={e.sets}  
          />
        } )}
      </View>
      {rootStore.workoutTimerStore.isRunning ? (
        <WorkoutTimer 
          currentTime={rootStore.workoutTimerStore.display} 
          percent={rootStore.workoutTimerStore.percent}
          onXPress={()=> {
            rootStore.workoutTimerStore.endTimer();
          }}
        />
      ) : (
        null
      )}
    </View>
  );
})