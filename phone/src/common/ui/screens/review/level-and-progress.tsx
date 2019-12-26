import React from 'react';
import {Level} from '../../../models/level';
import {View, StyleSheet} from 'react-native';
import {Icon} from 'react-native-elements';
import {TextBig1} from '../../common/app-texts';
import {Colors} from '../../styles/colors';

interface LevelAndProgressProps{
  level: Level;
  levelProgressPercent: number;
  learningProgressPercent: number;
}

export const LevelAndProgress: React.FC<LevelAndProgressProps> = ({
  level,
  levelProgressPercent = 1,
  learningProgressPercent = 0
}) => {
  
  return(
    <View>
      <View style={style.container}>
        <View style={style.currentLevelContainer} >
            <Icon name='star' color='#ffcf03' />
            <TextBig1 style={{color: Colors.secondary}}>{level.position}</TextBig1>
        </View>
        {levelProgressPercent > 0 && 
          <View style={style.levelProgressContainer} >
            <View style={[style.levelProgress, {width: levelProgressPercent + '%'}]} />
          </View>
        }

        {learningProgressPercent > 0 && 
          <View style={style.progressContainer} >
            <View style={[style.progress, {width: learningProgressPercent + '%'}]} />  
          </View>
        }
      </View>
    </View>
  );
}

const style = StyleSheet.create({
  container: {
    //position: 'absolute',
    //top: 5,
    //left: 3,
  },
  currentLevelContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingBottom: 3,
  },
  level: {
    color: Colors.secondary,
  },
  icon: {

  },
  levelProgressContainer: {
    width: 70,
    height: 5,
    borderWidth: 1,
    borderColor: 'rgb(188, 232, 241)',
    borderRadius: 4,
  },
  levelProgress: {
    backgroundColor: 'rgb(188, 232, 241)',
    borderRadius: 2,
    height: '100%',
  },
  progressContainer: {
    width: 70,
    height: 5,
    backgroundColor: 'lightgray',
    borderRadius: 4,
    marginTop: 1
  },
  progress: {
    height: '100%',
    backgroundColor: Colors.secondary,
    borderRadius: 4,
  }
})