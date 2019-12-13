class Answer{
  id: number;
  content: string;

  static fromApiJson(json): Answer{
    if( json == null){ return null; }
    return Object.assign(new Answer(), {
      id: json.id,
      content: json.content,
    });
  }
}

export {Answer}