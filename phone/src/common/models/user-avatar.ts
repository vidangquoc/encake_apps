class UserAvatar{
  url: string;
  tinyUrl: string;
  thumbUrl: string;
  teaserUrl: string;

  static fromApiJson(json): UserAvatar{
    if( json == null){ return null; }
    
    const a = new UserAvatar();
    a.url = json.url;
    a.tinyUrl = json.tiny.url;
    a.thumbUrl = json.thumb.url;
    a.teaserUrl = json.teaser.url;
    return a;
  }
}

export {UserAvatar}