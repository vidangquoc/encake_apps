import {apiService} from './api.service';
import {User} from '../../models/user';

class UserHttpService{

  createUser(user): Promise<any> {

    return new Promise( (resolve, reject) => {

      const data = {first_name: user.firstName, last_name: user.lastName, email: user.email};
      
      apiService.post("users", {user: data}).then( () => {
        resolve();
      }).catch(error => {
        
        if (error.status === 422) {
          const messages = error.data;
          error.errorMessages = {
            firstName: messages.first_name ? messages.first_name[0] : null ,
            lastName: messages.last_name ? messages.last_name[0] : null ,
            email: messages.email ? messages.email[0] : null ,
          };
        }
        
        reject(error);
      });
    });

  }

  recoverPassword(email): Promise<any>{

    return new Promise( (resolve, reject) => {

      apiService.put("users/recover_password", {email: email} ).then( () => {
        resolve();
      }).catch(error => {
        
        if (error.status === 422) {
          error.errorMessage = error.data.message;
        }
        
        reject(error);
      });
    });

  }

  addPointToBag(pointId): Promise<any>{

    return new Promise( (resolve, reject) => {

      apiService.post("users/add_point_to_bag", {point_id: pointId} ).then( () => {
        resolve();
      }).catch(error => {
        reject(error);
      });

    });
  }

  removePointFromBag(pointId): Promise<any>{
    return new Promise( (resolve, reject) => {
      apiService.put("users/deactivate_point_in_bag", {point_id: pointId} ).then( () => {
        resolve();
      }).catch(error => {
        reject(error);
      });
    });
  }

  getUserProfile(){
    return new Promise( (resolve, reject) => {
      apiService.get("users/profile").then( (response: any) => {
        resolve(User.fromApiJson(response.data));
      }).catch(error => {
        reject(error);
      });
    });
  }

  updateUserProfile(user): Promise<string>{
    const postData = {
      first_name: user.firstName,
      middle_name: user.middleName,
      last_name: user.lastName,
      password: user.password,
      password_confirmation: user.passwordConfirmation,
      gender: user.gender,
    }
    return new Promise( (resolve, reject) => {
      apiService.put("users/profile", {user: postData}).then( (response: any) => {
        resolve(response.data.message);
      }).catch(error => {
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
        reject(error);
      });
    });
  }
}

export const userHttpService = new UserHttpService();