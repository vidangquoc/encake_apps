import {UserAvatar} from './user-avatar';
class User{
  constructor(properties){
    this.id = properties.id;
    this.firstName = properties.firstName;
    this.middleName = properties.middleName;
    this.lastName = properties.lastName;
    this.email = properties.email;
    this.gender = properties.gender;
    this.avatar = properties.avatar;
  }
}

User.fromApiJson = (json) => {
  
  if( json == null){ return null; }
  
  return new User({
    id: json.id,
    firstName: json.first_name,
    middleName: json.middle_name,
    lastName: json.last_name,
    email: json.email,
    gender: json.gender,
    avatar: UserAvatar.fromApiJson(json.avatar)
  });
}

export {User}