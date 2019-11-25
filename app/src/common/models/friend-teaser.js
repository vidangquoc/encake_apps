class FriendTeaser{
  constructor(properties){
    this.id = properties.id;
    this.teasingPhase = properties.teasingPhase;
  }
}

FriendTeaser.fromApiJson = (json) => {
  
  if( json == null){ return null; }
  
  return new FriendTeaser({
    id: json.id,
    teasingPhase: json.teasing_phase,
  });
}

export {FriendTeaser}