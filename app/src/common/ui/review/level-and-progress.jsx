import React from 'react'
import PropTypes from 'prop-types';
import {levelAndProgressHoc} from '../../logic/';
import {IonIcon} from '@ionic/react';
import {star} from 'ionicons/icons';

function LevelAndProgress(props){
  
  const level = props.level;
  const levelProgressPercent = props.levelProgressPercent || 1;
  const learningProgressPercent = props.learningProgressPercent || 0;
  
  return(
    <div>
      <div id="level_container">
        <div id="current_level">
          <span id='icon'>
            <IonIcon icon={star}  />
          </span>
          <span id='level'>{level.position}</span>
        </div>
        {levelProgressPercent > 0 &&
          <div id="level_progress">
            <div style={{width: levelProgressPercent + '%'}} />
          </div>
        }
        {learningProgressPercent > 0 && 
          <div id="progress-container" >
            <div id="progress" style={{width: learningProgressPercent + '%'}} />  
          </div>
        }
      </div>
    </div>
  );
}

LevelAndProgress.propTypes = {
  level: PropTypes.object.isRequired,
  levelProgressPercent: PropTypes.number.isRequired,
  learningProgressPercent: PropTypes.number.isRequired,
}

const LevelAndProgressHoc = levelAndProgressHoc(LevelAndProgress); 
export {LevelAndProgress, LevelAndProgressHoc};