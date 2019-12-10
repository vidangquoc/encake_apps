class Answer{
  id: number;
  content: string;

  constructor(properties){
    this.id = properties.id;
    this.content = properties.content;
  }

  static fromApiJson(json): Answer{
    if( json == null){ return null; }
  
    return new Answer({
      id: json.id,
      content: json.content,
    });
  }
}

export {Answer}