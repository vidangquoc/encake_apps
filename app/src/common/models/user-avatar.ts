class UserAvatar{
  constructor(properties){
    this.url = properties.url;
    this.tinyUrl = properties.tinyUrl;
    this.thumbUrl = properties.thumbUrl;
    this.teaserUrl = properties.teaserUrl;
  }
}

UserAvatar.fromApiJson = (json) => {
  
  if( json == null){ return null; }
  
  return new UserAvatar({
    url: json.url,
    tinyUrl: json.tiny.url,
    thumbUrl: json.thumb.url,
    teaserUrl: json.teaser.url,
  });
}

export {UserAvatar}