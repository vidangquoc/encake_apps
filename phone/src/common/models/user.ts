import {Level} from './level';
import {UserAvatar} from './user-avatar';

class User{
  id: number;
  firstName: string;
  middleName: string;
  lastName: string;
  email: string;
  gender: string;
  password: string;
  passwordConfirmation: string;
  avatar: UserAvatar;
  level: Level;
  authToken: string;

  static fromApiJson(json: any): User{
  
    if( json == null){ return null; }
    
    const u = new User();
    u.id = json.id;
    u.firstName = json.first_name;
    u.middleName = json.middle_name;
    u.lastName = json.last_name;
    u.email = json.email;
    u.gender = json.gender;
    u.password = '';
    u.passwordConfirmation = '';
    u.level = Level.fromApiJson(json.level);
    u.avatar = UserAvatar.fromApiJson(json.avatar);

    return u;
  }

}

export {User}