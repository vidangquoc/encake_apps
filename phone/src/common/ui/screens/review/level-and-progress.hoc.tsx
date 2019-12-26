import React from 'react';
import {LevelAndProgress} from './level-and-progress';
import { Level } from '../../../models/level';

interface LevelAndProgressHocProps{
  previousLevel: Level;
  currentLevel: Level;
  currentScore: number;
  learningProgressPercent: number;
}

export const LevelAndProgressHoc: React.FC<LevelAndProgressHocProps> = ({
  previousLevel,
  currentLevel,
  currentScore,
  learningProgressPercent,
}) => {

  const calculateLevelProgress = () => {
    
    let progressPercent = 0;

    if((previousLevel == null)) { //current level is the lowest level
      progressPercent = (currentScore/currentLevel.highestScore)*100;
    
    } else {
      let currentLevelScore = currentLevel.highestScore - previousLevel.highestScore;
      let scoreGainedInCurrentLevel = currentScore - previousLevel.highestScore;
      progressPercent = (scoreGainedInCurrentLevel/currentLevelScore)*100;
    }
      
    //making the progress look faster
    if (progressPercent < 50) {
      progressPercent = progressPercent + (progressPercent/2);
    } else {
      progressPercent = progressPercent + ((100 - progressPercent)/2);
    }
                
    if (progressPercent > 100) { progressPercent = 99; } //current score exceeds the highest score of the highest level
        
    return progressPercent;
  }

  if(currentLevel){
    return <LevelAndProgress 
      level={currentLevel}
      levelProgressPercent={calculateLevelProgress()}
      learningProgressPercent={learningProgressPercent}
      />
  }else{
    return null;
  }
}