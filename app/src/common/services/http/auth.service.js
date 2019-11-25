import localStorage from 'store';
import apiService from './api.service';

export class AuthService{
  
  logIn(credentials){
    return new Promise((resolve, reject)=> {
      apiService.post('sessions', {user: credentials}).then(response => {
        this._setCurrentUser(response.data)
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
        let user = localStorage.get('current_user') 
        let credentials = {user_id: user.id, auth_token: user.auth_token};
        apiService.post('sessions/authenticate_by_token', {user: credentials}).then(response => {
          let user = response.data
          this._setCurrentUser(user)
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
        let anonymousToken = this._currentAnonymousToken || localStorage.get('current_anonymous_token');
        if(anonymousToken){
          this._setCurrentAnonymousToken(anonymousToken)
          resolve(anonymousToken)
        }else{
          apiService.post('sessions/create_anonymous').then(response => {
            this._setCurrentAnonymousToken(response.data.auth_token);
            resolve(response.data.auth_token);
          }).catch(error => {
            reject(error);
          });
        }
      }  
    });
  }

  currentUser(){
    return this._currentUser || localStorage.get('current_user');
  }

  currentAnonymousToken(){
    this._currentAnonymousToken || localStorage.get('current_anonymous_token'); 
  }

  _setCurrentUser(user){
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

}

const authService = new AuthService();

export default authService;