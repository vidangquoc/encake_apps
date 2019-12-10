import React from 'react';
import PropTypes from 'prop-types';

export default function levelAndProgressHoc(Wrapped){
  
  function LevelAndProgressHoc(props){

    function calculateLevelProgress(previousLevel, currentLevel, currentScore){
      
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

    if(props.currentLevel){
      return <Wrapped 
        level={props.currentLevel}
        levelProgressPercent={calculateLevelProgress(props.previousLevel, props.currentLevel, props.currentScore)}
        learningProgressPercent={props.learningProgressPercent}
       />
    }else{
      return null;
    }
  }

  LevelAndProgressHoc.propTypes = {
    previousLevel: PropTypes.object,
    currentLevel: PropTypes.object,
    currentScore: PropTypes.number.isRequired,
    learningProgressPercent: PropTypes.number.isRequired,
  }

  return LevelAndProgressHoc;
}

export {levelAndProgressHoc}