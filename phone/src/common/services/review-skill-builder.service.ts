import { Point } from '../models/point';

class ReviewedSkillBuilderService {
  
  build(points: Point[]): Point[] {
    
    const pointsWithReviewedSkill = [];
    
    for (const point of points) {
      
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
        
    const pointsGroupedBySkill = [];
    
    for (const reviewedSkill of ['interpret', 'grammar', 'sentence_dictate', 'sentence_listen_and_repeat']) {    
      
      for (const point of pointsWithReviewedSkill) {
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

      const skills = [];
      for(const split of skillsToBuild.split(',')){
        skills.push( split.replace(/^ +/).replace(/ $/) );
      }
      skillsToBuild = skills;
    }
    
    const pointsWithReviewedSkill = [];
    
    for (const point of points) {                            
      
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
          
    const pointsGroupedBySkill = [];
    
    for (const reviewedSkill of ['interpret', 'grammar', 'sentence_listen_and_repeat', 'sentence_dictate']) {
      for (const point of pointsWithReviewedSkill) {
        if (point.reviewedSkill === reviewedSkill) { pointsGroupedBySkill.push(point); }
      }
    }
    
    return pointsGroupedBySkill;
  }
  

  clonePointForSkill(point: Point, skill: string): Point {
    const newPoint = Object.assign(new Point(), point);
    newPoint.reviewedSkill = skill;
    return newPoint;
  }

}

export const reviewedSkillBuilderService = new ReviewedSkillBuilderService();