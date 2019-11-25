import { Point } from '../models';

class ReviewedSkillBuilderService {
  
  build(points) {
    
    let pointsWithReviewedSkill = [];
    
    for (var point of points) {
      
      if (point.reviewedSkill) { //reviewed
        
        if(point.reviewedSkill === 'verbal') {
          
          if (point.isValid) { 
            
            if (point.effectivelyReviewedTimes < 2) {
              
              point.reviewedSkill = 'sentence_dictate';
              
            } else {
              
              point.reviewedSkill = 'sentence_listen_and_repeat';
            }
              
          } else {
            
            if (point.mainExample != null) {
            
              point.reviewedSkill = 'sentence_dictate';
              
            } else {
              
              point.reviewedSkill = 'interpret';
            }
          }
        }
        
        pointsWithReviewedSkill.push(point);
        
      } else { //new
        
        pointsWithReviewedSkill.push(this.clonePointForSkill(point, 'interpret'));
        
        if (point.isValid) {
          
          if (point.question != null) { pointsWithReviewedSkill.push(this.clonePointForSkill(point, 'grammar')); }
        }
      }
    }
        
    let pointsGroupedBySkill = [];
    
    for (let reviewedSkill of ['interpret', 'grammar', 'sentence_dictate', 'sentence_listen_and_repeat']) {    
      
      for (point of pointsWithReviewedSkill) {
        if (point.reviewedSkill === reviewedSkill) { pointsGroupedBySkill.push(point); }
      }
    }
              
    return pointsGroupedBySkill;
  }


  buildForLessonPreview(points, skillsToBuild) {
    
    let skill;
    if (skillsToBuild === 'all') {
      
      skillsToBuild = ['interpret', 'grammar', 'sentence_dictate', 'sentence_listen_and_repeat'];
    
    } else {

      let skills = [];
      for( let split of skillsToBuild.split(',')){
        skills.push( split.replace(/^ +/).replace(/ $/) );
      }
      skillsToBuild = skills;
    }
    
    let pointsWithReviewedSkill = [];
    
    for (var point of points) {                            
      
      for (skill of skillsToBuild) {
        
        if (skill === 'interpret') {
          pointsWithReviewedSkill.push(this.clonePointForSkill(point, 'interpret'));
        }
          
        if (skill === 'grammar' && point.question) {
          pointsWithReviewedSkill.push(this.clonePointForSkill(point, 'grammar'));
        }
        
        if (skill === 'sentence_dictate' && point.mainExample) {
          pointsWithReviewedSkill.push(this.clonePointForSkill(point, 'sentence_dictate'));
        }

        if (skill === 'sentence_listen_and_repeat' && point.mainExample) {
          pointsWithReviewedSkill.push(this.clonePointForSkill(point, 'sentence_listen_and_repeat'));
        }
      }
    }
          
    let pointsGroupedBySkill = [];
    
    for (let reviewedSkill of ['interpret', 'grammar', 'sentence_listen_and_repeat', 'sentence_dictate']) {
      for (point of pointsWithReviewedSkill) {
        if (point.reviewedSkill === reviewedSkill) { pointsGroupedBySkill.push(point); }
      }
    }
    
    return pointsGroupedBySkill;
  }
  

  clonePointForSkill(point, skill) {
    let newPoint = new Point(point);
    newPoint.reviewedSkill = skill;
    return newPoint;
  }

}

const reviewedSkillBuilderService = new ReviewedSkillBuilderService();
export default reviewedSkillBuilderService;