import apiService from './api.service';
import {FriendTeaser} from '../../models/';

class FriendTeaserHttpService{
  
  list(){

    return new Promise((resolve, reject)=> {
      
      apiService.get( "friend_teasers" ).then(function(response){
        
        let json_teasers = response.data;
        
        let teasers = json_teasers.map( (json_teaser)=> {
          return FriendTeaser.fromApiJson(json_teaser);
        })
        
        resolve(teasers);

      }).catch(error => {
        reject(error);
      });

    });

  }

  updateTeaserForAction(actionId, teaserId){
    return apiService.put( "user_actions/" + actionId + "/update_teaser" , {teaser_id: teaserId});
  }

}

const friendTeaserHttpService = new FriendTeaserHttpService();
export default friendTeaserHttpService;