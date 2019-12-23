import {apiService} from './api.service';

class OpportunityHttpService{
  
  ignoreOpportunity(opportunityId){

    return new Promise((resolve, reject)=> {
      
      apiService.put( "opportunities/" + opportunityId + "/ignore" ).then(function(){
        resolve({});
      }).catch(error => {
        reject(error);
      });
    });

  }

  takeOpportunity(opportunityId: number, numberOfUsedLuckyStars: number): Promise<boolean>{

    return new Promise((resolve, reject)=> {
      
      apiService.put( "opportunities/" + opportunityId + "/take", {number_of_used_lucky_stars: numberOfUsedLuckyStars}).then(function(response: any){
        resolve(response.data.is_won);
      }).catch(error => {
        reject(error);
      });
    });
  }

}

export const opportunityHttpService = new OpportunityHttpService();