import {localStorage} from '../local-storage';
import {User} from '../../models/user';

export class AuthDataService{

  private _currentUser: User;
  private _currentAnonymousToken: string;

  get currentUser(): User{
    return this._currentUser;
  }

  get currentUserFromLocalStorage(): User{
    if(localStorage.get('current_user')){
      return localStorage.get('current_user') as User
    }
    return null;
  }
  
  get currentAnonymousToken(): string {
    return this._currentAnonymousToken 
  }

  get currentAnonymousTokenFromLocalStorage(): string{
    return localStorage.get('current_anonymous_token');
  }

  setCurrentUser(user: User){
    this._currentUser = user;
    localStorage.set('current_user', user);
    this.unsetCurrentAnonymousToken();
  }

  unsetCurrentUser(){
    this._currentUser = null;
    localStorage.remove('current_user');
  }

  setCurrentAnonymousToken(token){
    this._currentAnonymousToken = token
    localStorage.set('current_anonymous_token', token)
  }

  unsetCurrentAnonymousToken(){
    this._currentAnonymousToken = null;
    localStorage.remove('current_anonymous_token')
  }
}

export const authDataService = new AuthDataService();