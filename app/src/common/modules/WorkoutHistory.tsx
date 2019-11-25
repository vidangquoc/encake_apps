import * as React from 'react';
import { View, Text, Button } from 'react-native';
import {observer} from 'mobx-react-lite';
import { RootStoreContext } from '../stores/RootStore';
import { RouteComponentProps } from 'react-router';

interface Props extends RouteComponentProps{}

export const WorkoutHistory: React.FC<Props> = observer( ({history}) => {
  const rootStore = React.useContext(RootStoreContext);
  console.log('Render History')
  return (
    <View>
      <Text>Workout history Page</Text>
      <Button 
        title='create workout' 
        onPress={() => {
          rootStore.workoutStore.currentExercises = [{
            exercise: 'Squat',
            numSets: 5,
            reps: 5,
            sets: ['', '', '', '', ''],
            weight: 260
          },
          {
            exercise: 'Bench Press',
            numSets: 5,
            reps: 5,
            sets: ['', '', '', '', ''],
            weight: 200
          },
          {
            exercise: 'Deadlift',
            numSets: 1,
            reps: 5,
            sets: ['', 'x', 'x', 'x', 'x'],
            weight: 360
          }];

          history.push('/current-workout');
        }}>

      </Button>
    </View>
  );
})