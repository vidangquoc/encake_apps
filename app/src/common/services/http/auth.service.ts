import {apiService} from './api.service';
import {authDataService} from './auth-data.service';
import {User} from '../../models/user';

export class AuthService{

  async logIn(credentials){
    try{
      const response: any = await apiService.post('sessions', {user: credentials});
      authDataService.setCurrentUser(this.userFromJson(response.data));
    }catch(error){
      if(error.status === 422){
        error.message = error.data.message;
      }
      throw(error);
    }
  }

  async logOut(){
    //await this.findCurrentUser();
    authDataService.unsetCurrentUser(); 
  }

  logOut_Old(){
    return new Promise((resolve, reject) => {
      this.findCurrentUser().then( user => {
        authDataService.unsetCurrentUser();
        resolve(null);
      }).catch(error => {
        reject(error);
      });
    });
  }

  findCurrentUser(){
    return new Promise((resolve, reject) => {
      if(authDataService.currentUser){
        resolve(authDataService.currentUser);
      }else if(authDataService.currentUserFromLocalStorage){
        const user = authDataService.currentUserFromLocalStorage;
        const credentials = {user_id: user.id, auth_token: user.authToken};
        apiService.post('sessions/authenticate_by_token', {user: credentials}).then( (response: any) => {
          const user = this.userFromJson(response.data);
          authDataService.setCurrentUser(user);
          resolve(user)    
        }).catch(error => {
          reject(error);
        });
      }else{
        resolve(null)
      }
    });
  }

  requestAnonymousToken(){
    return new Promise((resolve, reject)=> {
      if(authDataService.currentUser){
        resolve("Active User");
      }else{
        const anonymousToken = authDataService.currentAnonymousToken || authDataService.currentAnonymousTokenFromLocalStorage;
        if(anonymousToken){
          authDataService.setCurrentAnonymousToken(anonymousToken);
          resolve(anonymousToken)
        }else{
          apiService.post('sessions/create_anonymous').then((response: any) => {
            authDataService.setCurrentAnonymousToken(response.data.auth_token);
            resolve(response.data.auth_token);
          }).catch(error => {
            reject(error);
          });
        }
      }  
    });
  }

  private userFromJson(json: any): User{
    const user = new User();
    user.firstName = json.first_name;
    user.lastName = json.last_name;
    user.authToken = json.auth_token;
    return user;
  }
}

export const authService = new AuthService();