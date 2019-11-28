import {localStorage} from '../local-storage';
import {apiService} from './api.service';
import {User} from '../../models';

export class AuthService{
  _currentUser: User;
  _currentAnonymousToken: string;

  logIn(credentials){
    return new Promise((resolve, reject)=> {
      apiService.post('sessions', {user: credentials}).then((response: any) => {
        this._setCurrentUser(this._userFromJson(response.data))
        resolve()    
      }).catch(error => {
        reject(error);
      });
    });
  }

  logOut(){
    return new Promise((resolve, reject) => {
      this.findCurrentUser().then( user => {
        this._unsetCurrentUser();
        resolve(null);
      }).catch(error => {
        reject(error);
      });
    });
  }

  findCurrentUser(){
    return new Promise((resolve, reject) => {
      if(this._currentUser){
        resolve(this._currentUser);
      }else if(localStorage.get('current_user')){
        const user = localStorage.get('current_user') as User;
        const credentials = {user_id: user.id, auth_token: user.authToken};
        apiService.post('sessions/authenticate_by_token', {user: credentials}).then( (response: any) => {
          const user = this._userFromJson(response.data);
          this._setCurrentUser(user);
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
      if(localStorage.get('is_active_user')){
        resolve("Active User");
      }else{
        const anonymousToken = this._currentAnonymousToken || localStorage.get('current_anonymous_token');
        if(anonymousToken){
          this._setCurrentAnonymousToken(anonymousToken)
          resolve(anonymousToken)
        }else{
          apiService.post('sessions/create_anonymous').then((response: any) => {
            this._setCurrentAnonymousToken(response.data.auth_token);
            resolve(response.data.auth_token);
          }).catch(error => {
            reject(error);
          });
        }
      }  
    });
  }

  currentUser(): User{
    if(this._currentUser){
      return this._currentUser;
    }else if(localStorage.get('current_user')){
      return localStorage.get('current_user') as User
    }
    return null;
  }

  currentAnonymousToken(): string {
    return this._currentAnonymousToken || localStorage.get('current_anonymous_token'); 
  }

  _setCurrentUser(user: User){
    this._currentUser = user;
    localStorage.set('current_user', user);
    localStorage.set('is_active_user', true);
    this._unsetCurrentAnonymousToken();
  }

  _unsetCurrentUser(){
    this._currentUser = null;
    localStorage.remove('current_user');
  }

  _setCurrentAnonymousToken(token){
    this._currentAnonymousToken = token
    localStorage.set('current_anonymous_token', token)
  }

  _unsetCurrentAnonymousToken(){
    this._currentAnonymousToken = null;
    localStorage.remove('current_anonymous_token')
  }

  _userFromJson(json: any): User{
    const user = new User();
    user.firstName = json.first_name;
    user.lastName = json.last_name;
    user.authToken = json.auth_token;
    return user;
  }
}

export const authService = new AuthService();