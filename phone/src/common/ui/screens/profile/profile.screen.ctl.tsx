import {observable, action, decorate} from 'mobx';
import {createContext} from 'react';
import {userHttpService} from '../../../services/http/user.service';
import {appEventsService as appEvents} from '../../../services/app-events.service';
import {User} from '../../../models/user';

class ProfileScreenController{
  isLoading = true;
  isUpdating = false;
  isAvatarUploading = false;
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

  uploadAvatar = async(imagePath: string, image?: File, crop?: {x: number; y: number; width: number; height: number}) => {
    this.isAvatarUploading = true;
    try{
      const response: any = await userHttpService.uploadAvatar(imagePath, image, crop);
      this.user = Object.assign({}, this.user, {avatar: response.avatar});
    }catch(e){
      appEvents.handleError({error: e});
    }
    this.isAvatarUploading = false;
  }

}

decorate(ProfileScreenController, {
  isLoading: observable,
  isUpdating: observable,
  isAvatarUploading: observable,
  user: observable,
  errorMessages: observable,
  onInit: action,
  handleSubmit: action,
  uploadAvatar: action,
})

export const profileScreenController = createContext(new ProfileScreenController());  