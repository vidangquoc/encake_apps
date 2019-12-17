import {Point} from '../../../models/point';

interface Params {
  open: boolean;
  point: Point;
  stage: string;
  showReminding: boolean;
  firstListening: boolean;
}

export const activeActionButtonCalculator = (params: Params) => {
      
  const point = params.point;
  const stage = params.stage;
  const showReminding = params.showReminding;
  const firstListening = params.firstListening;

  const activeButtons: any = {};
  const skill = point.reviewedSkill;
  const isPrivatePoint = point.isPrivate;
  const isMastered = false;
  const hasSound = point.hasSound();
  const hasExampleSound = point.hasExampleSound();

  if(stage === 'asking'){
    
    if(skill === 'interpret'){
      if(isPrivatePoint){
        activeButtons.edit = true; 
      }
      if(showReminding){
        activeButtons.searchImage = true; 
      }
    }else if(skill === 'reverse_interpret'){
      if(showReminding && hasSound){ 
        activeButtons.playSound = true;
      }
      if(isPrivatePoint && showReminding){
        activeButtons.edit = true;
      }
      if(showReminding){
        activeButtons.searchImage = true; 
      }
    }else if(skill === 'grammar'){
      if(!isPrivatePoint){
        activeButtons.viewLesson = true; 
      }
    }else if(skill === 'sentence_dictate'){
      activeButtons.speech = true;
      if(showReminding && hasExampleSound){
        activeButtons.playSound = true; 
      }
      if(isPrivatePoint){
        activeButtons.edit = true; 
      }
      if(!isPrivatePoint){
        activeButtons.viewLesson = true; 
      }
    }else if(skill === 'sentence_reverse_interpret'){
      activeButtons.speech = true;
      if(showReminding && hasExampleSound){
        activeButtons.playSound = true; 
      }
      if(! isPrivatePoint){
        activeButtons.viewLesson = true; 
      }
      if(isPrivatePoint && showReminding){
        activeButtons.edit = true;
      }
    }else if(skill === 'sentence_listen_and_repeat'){
      if(!firstListening){
        activeButtons.speech = true;
        if(hasExampleSound){
          activeButtons.playSound = true; 
        }
        if(isPrivatePoint && showReminding){
          activeButtons.edit = true; 
        }
        if(! isPrivatePoint){
          activeButtons.viewLesson = true; 
        }
      }
    }  
  }else{
    
    if(skill === 'interpret'){
      activeButtons.searchImage = true;
      activeButtons.viewExample = true;
      if(hasSound){
        activeButtons.playSound = true; 
      }
      if(isPrivatePoint){
        activeButtons.edit = true; 
      }
    }else if(skill === 'reverse_interpret'){
      activeButtons.searchImage = true;
      activeButtons.viewExample = true;
      if(hasSound){
        activeButtons.playSound = true;
      }
      if(isPrivatePoint){
        activeButtons.edit = true;
      }
    }else if(skill === 'grammar'){
      if(! isPrivatePoint){
        activeButtons.viewLesson = true; 
      }
    }else if(skill === 'sentence_reverse_interpret'){
      if(hasExampleSound){
        activeButtons.playSound = true; 
      }
      if(isPrivatePoint){
        activeButtons.edit = true; 
      }
      if(isPrivatePoint){
        activeButtons.viewLesson = true; 
      }
    }else if(skill === 'sentence_listen_and_repeat'){
      if(hasExampleSound){
        activeButtons.playSound = true; 
      }
      if(isPrivatePoint){
        activeButtons.edit = true; 
      }
      if(!isPrivatePoint){
        activeButtons.viewLesson = true;  
      }
    }
  }

  if(!firstListening)
  {
    if(! isMastered){
      activeButtons.master = true; 
    }
    if(isMastered){
      activeButtons.umaster = true; 
    }
  }
  
  return activeButtons;
}