import {observable, action, decorate} from 'mobx';
import {createContext} from 'react';
import {userHttpService} from '../../../services/http/user.service';
import {appEventsService as appEvents} from '../../../services/app-events.service';
import {User} from '../../../models/user';

class ProfileScreenController{
  isLoading = true;
  isUpdating = false;
  user: User;
  errorMessages = {}

  onInit = async () => {
    try{
      const user = await userHttpService.getUserProfile();
      this.user = user;
      this.isLoading = false;
    }catch(e){
      appEvents.handleError({error: e});
    }
  }

  handleSubmit = async (user: User) => {
    
    this.isUpdating = true;
    this.errorMessages = {};

    try{
      const responseMessage = await userHttpService.updateUserProfile(user);
      this.isUpdating = false;
      appEvents.openToast({message: responseMessage});
    }catch(error){
      this.isUpdating = false;
      if (error.status === 422) {
        this.errorMessages = error.errorMessages;
      }else{
        appEvents.handleError({error});
      }
    }
  }

  uploadAvatar = async(imagePath: string) => {
    const response: any = await userHttpService.uploadAvatar(imagePath);
    this.user = Object.assign({}, this.user, {avatar: response.avatar});
  }

}

decorate(ProfileScreenController, {
  isLoading: observable,
  isUpdating: observable,
  user: observable,
  errorMessages: observable,
  onInit: action,
  handleSubmit: action,
  uploadAvatar: action,
})

export const profileScreenController = createContext(new ProfileScreenController());  