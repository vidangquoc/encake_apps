import {apiService} from './api.service';
import {FriendTeaser} from '../../models/friend-teaser';

class FriendTeaserHttpService{
  
  list(): Promise<FriendTeaser[]>{

    return new Promise((resolve, reject)=> {
      
      apiService.get( "friend_teasers" ).then(function(response: any){
        
        const jsonTeasers = response.data || [];
        
        const teasers: FriendTeaser[] = jsonTeasers.map( (jsonTeaser)=> {
          return FriendTeaser.fromApiJson(jsonTeaser);
        })
        
        resolve(teasers);

      }).catch(error => {
        reject(error);
      });

    });

  }

  updateTeaserForAction(actionId: number, teaserId: number){
    return apiService.put( "user_actions/" + actionId + "/update_teaser" , {teaser_id: teaserId});
  }

}

export const friendTeaserHttpService = new FriendTeaserHttpService();