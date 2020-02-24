import {observable, action, decorate} from 'mobx';
import {createContext} from 'react';
import {userHttpService} from '../../../services/http/user.service';
import {eventManager} from '../../../services/event-manager';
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
      eventManager.emitGlobal('HANDLE_ERROR',{e});
    }
  }

  handleSubmit = async (user: User) => {
    
    this.isUpdating = true;
    this.errorMessages = {};

    try{
      const responseMessage = await userHttpService.updateUserProfile(user);
      this.isUpdating = false;
      eventManager.emitGlobal('OPEN_TOAST', {message: responseMessage});
    }catch(error){
      this.isUpdating = false;
      if (error.status === 422) {
        this.errorMessages = error.errorMessages;
      }else{
        eventManager.emitGlobal('HANDLE_ERROR',{error});
      }
    }
  }

  uploadAvatar = async(imagePath: string) => {
    const response: any = await userHttpService.uploadAvatar(imagePath);
    this.user = Object.assign({}, this.user, {avatar: response.avatar});
    //eventManager.emitGlobal('OPEN_TOAST', {message: response.message});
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