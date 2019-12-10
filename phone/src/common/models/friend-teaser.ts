class FriendTeaser{
  id: number;
  teasingPhrase: string;

  static fromApiJson(json): FriendTeaser{
  
    if( json == null){ return null; }
    
    const friendTeaser = new FriendTeaser();
    friendTeaser.id = json.id;
    friendTeaser.teasingPhrase = json.teasing_phase;
    return friendTeaser;
  }

}
export {FriendTeaser}