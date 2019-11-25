class Answer{
  constructor(properties){
    this.id = properties.id;
    this.content = properties.content;
  }
}

Answer.fromApiJson = (json) => {
  
  if( json == null){ return null; }
  
  return new Answer({
    id: json.id,
    content: json.content,
  });
}

export {Answer}