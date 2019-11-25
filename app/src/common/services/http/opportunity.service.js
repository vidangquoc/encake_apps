import apiService from './api.service';

class OpportunityHttpService{
  
  ignoreOpportunity(opportunityId){

    return new Promise((resolve, reject)=> {
      
      apiService.put( "opportunities/" + opportunityId + "/ignore" ).then(function(response){
        resolve({});
      }).catch(error => {
        reject(error);
      });
    });

  }

  takeOpportunity(opportunityId, numberOfUsedLuckyStars){

    return new Promise((resolve, reject)=> {
      
      apiService.put( "opportunities/" + opportunityId + "/take", {number_of_used_lucky_stars: numberOfUsedLuckyStars}).then(function(response){
        resolve(response.data.is_won);
      }).catch(error => {
        reject(error);
      });
    });
  }

}

const opportunityHttpService = new OpportunityHttpService();
export default opportunityHttpService;