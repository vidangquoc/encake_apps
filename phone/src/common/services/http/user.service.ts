import {apiService} from './api.service';
import {User} from '../../models/user';
import FormData from 'form-data';
import {utilService} from '../../services/util.service';
import { UserAvatar } from '../../models/user-avatar';

class UserHttpService{

  async createUser(user: User){
    try{
      const data = {first_name: user.firstName, last_name: user.lastName, email: user.email};
      await apiService.post("users", {user: data})  
    }catch(error){
      if (error.status === 422) {
        const messages = error.data;
        error.errorMessages = {
          firstName: messages.first_name ? messages.first_name[0] : null ,
          lastName: messages.last_name ? messages.last_name[0] : null ,
          email: messages.email ? messages.email[0] : null ,
        };
      }
      throw(error);
    }
  }

  async recoverPassword(email: string){
    try{
      await apiService.put("users/recover_password", {email: email} ); 
    }catch(error){
      if (error.status === 422) {
        error.message = error.data.message;
      }
      throw(error);
    }
  }

  async addPointToBag(pointId: number){
    await apiService.post("users/add_point_to_bag", {point_id: pointId} ); 
  }

  async removePointFromBag(pointId: number): Promise<any>{
    await apiService.put("users/deactivate_point_in_bag", {point_id: pointId}); 
  }

  async getUserProfile(){
    const response = await apiService.get("users/profile");
    return User.fromApiJson(response.data);
  }

  async updateUserProfile(user: User){
    const postData = {
      first_name: user.firstName,
      middle_name: user.middleName,
      last_name: user.lastName,
      password: user.password,
      password_confirmation: user.passwordConfirmation,
      gender: user.gender,
    }

    try{
      const response: any = await apiService.put("users/profile", {user: postData});
      return response.data.message;
    }catch(error){
      if (error.status === 422) {
        const messages = error.data;
        error.errorMessages = {
          firstName: messages.first_name ? messages.first_name[0] : null,
          lastName: messages.last_name ? messages.last_name[0] : null,
          password: messages.password ? messages.password[0] : null,
          passwordConfirmation: messages.password_confirmation ? messages.password_confirmation[0] : null,
          gender: messages.gender ? messages.gender[0] : null,
        };
      }
      throw(error);
    }
  }

  async uploadAvatar(imagePath?: string, image?: File, crop?: any): Promise<any>{
    const data = new FormData();

    if(imagePath){//from apps
      const imageName = utilService.extractFileNameFromUrl(imagePath);
      data.append('avatar', {
        name: imageName, 
        type: 'multipart/form-data', 
        uri: imagePath
      });
    }else{//from web
      if(image){
        data.append('avatar', image);
      }
      data.append('avatar_cropping_data[x]', crop.x);
      data.append('avatar_cropping_data[y]', crop.y);
      data.append('avatar_cropping_data[width]', crop.width);
      data.append('avatar_cropping_data[height]', crop.height);
    }

    const response: any = await apiService.put('users/update_avatar', data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      }
    });

    return {
      message: response.data.message,
      avatar: UserAvatar.fromApiJson(response.data.avatar)
    }
  }

  async getFriends(): Promise<User[]>{
    const response: any = await apiService.get("users/friends");
    const friends = response.data.map((friendJson: any) => {
      return User.fromApiJson(friendJson);
    });
    return friends;
  }
}

export const userHttpService = new UserHttpService();