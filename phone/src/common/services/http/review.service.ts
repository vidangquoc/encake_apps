import {apiService} from './api.service';
import {Point} from '../../models/point';
import {Level} from '../../models/level';
import {Opportunity} from '../../models/opportunity';
import {reviewedSkillBuilderService} from '../review-skill-builder.service';

class ReviewHttpService{
  
  init(forcedMode = null): Promise<any>{
    
    return new Promise((resolve, reject)=> {
      
      apiService.get('/reviews/init_review', {params: {forced_mode: forcedMode}}).then(function(response: any){
        
        const jsonPoints = response.data.points || []; 
        const points = jsonPoints.map((jsonPoint) => { return Point.fromApiJson(jsonPoint); });

        console.log(points[0].constructor.name)

        resolve({
          mode: response.data.mode,
          forcedMode: forcedMode,
          points: reviewedSkillBuilderService.build(points),
          numberOfDuePoints: response.data.due_points,
          numberOfTotalPoints: response.data.total_points,
          previousLevel: Level.fromApiJson(response.data.around_levels[0]),
          currentLevel: Level.fromApiJson(response.data.around_levels[1]),
          currentScore: response.data.score,
        });

      }).catch(error => {
        reject(error);
      });

    });
  }

  process(forcedMode, remindedTimes): Promise<any>{

    return new Promise((resolve, reject)=> {

      apiService.post('/reviews/process_review', {forced_mode: forcedMode, reminded_times: this._prepareRemindedTimes(remindedTimes)}).then(function(response: any){
        
        const processResult = response.data.process_review_result;
        const jsonPoints = response.data.points || []; 
        const points = jsonPoints.map((jsonPoint) => { return Point.fromApiJson(jsonPoint); });

        resolve({
          mode: response.data.mode,
          forcedMode: forcedMode,
          points: reviewedSkillBuilderService.build(points),
          numberOfDuePoints: response.data.due_points,
          numberOfLearntPoints: response.data.learnt_points || 0,
          currentScore: response.data.score,
          //process results
          previousLevel: response.data.around_levels ? Level.fromApiJson(response.data.around_levels[0]) : null,
          currentLevel: response.data.around_levels ? Level.fromApiJson(response.data.around_levels[1]) : null,
          scoreChange: processResult.score_change,
          overcomeFriends: processResult.overcome_friends,
          actionId: processResult.action_id,
          numberOfRewardedLuckyStars: processResult.number_of_rewarded_lucky_stars,
          levelChanged: processResult.level_changed !== 0,
          opportunity: Opportunity.fromApiJson(processResult.opportunity),
        });

      }).catch(error => {
        reject(error);
      });
      
    });
  }

  loadPointsBeingReviewed(mode, skills): Promise<any>{

    return new Promise((resolve, reject)=> {
      
      apiService.post('reviews/load_points_being_reivewed', {mode: mode, skills: skills}).then(function(response: any){

        const jsonPoints = response.data.points || [];
        const points = jsonPoints.map((jsonPoint) => { return Point.fromApiJson(jsonPoint); });
        
        resolve({
          points: reviewedSkillBuilderService.build(points),
          previousLevel: Level.fromApiJson(response.data.around_levels[0]),
          currentLevel: Level.fromApiJson(response.data.around_levels[1]),
        });

      }).catch(error => {
        reject(error);
      });

    });
  }

  detectLinkedSkillsOfExampleAndMarkAsReminded(exampleId, pointIds){
    apiService.post('/reviews/detect_linked_skills_of_example_and_mark_as_reminded', {example_id: exampleId,point_ids: pointIds});
  }
  
  resetEffectivelyReviewedTimes(pointId): Promise<any>{
    
    return new Promise((resolve, reject) => {
      
      apiService.put('/reviews/reset_effectively_reviewed_times', {point_id: pointId}).then(function(){
        resolve();
      }).catch(error => {
        reject(error);
      });
    
    });
  }

  _prepareRemindedTimes(remindedTimes){

    const preparedRemindedTimes = [];

    for(const remindedTime of remindedTimes){
      const preparedRemindedTime: any = {};
      preparedRemindedTime.is_mastered = remindedTime.isMastered;
      preparedRemindedTime.point_id = remindedTime.pointId;
      preparedRemindedTime.skill_id = remindedTime.skillId;
      preparedRemindedTime.skill_symbol = remindedTime.skillSymbol;
      preparedRemindedTimes.push(preparedRemindedTime);
    }

    return preparedRemindedTimes;
  }

}

export const reviewHttpService = new ReviewHttpService();