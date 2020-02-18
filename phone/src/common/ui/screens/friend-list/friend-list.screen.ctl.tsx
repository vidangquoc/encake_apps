import {observable, action, decorate} from 'mobx';
import {createContext} from 'react';
import {userHttpService} from '../../../services/http/user.service';
import {eventManager} from '../../../services/event-manager';
import {User} from '../../../models/user';

class FriendListScreenController{
  isLoading = true;
  friends: User[] = [];

  onScreenInit = async() => {
    try{
      //this.point = await pointHttpService.getPoint(pointId); 
      this.friends = await userHttpService.getFriends();
      this.isLoading = false;
    }catch(error){
      eventManager.emitGlobal('HANDLE_ERROR',{error})
    }
  } 

}

decorate(FriendListScreenController, {
  isLoading: observable,
  friends: observable,
})

export const friendListScreenController = createContext(new FriendListScreenController());  