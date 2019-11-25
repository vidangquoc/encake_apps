import {Answer} from './answer';

export default class Question{
  constructor(properties){
    this.id = properties.id;
    this.pointId = properties.pointId;
    this.questionType = properties.questionType;
    this.content = properties.content;
    this.answer = properties.answer;
    this.rightAnswerId = properties.rightAnswerId;
    this.answers = properties.answers;
  }
}

Question.fromApiJson = (json) => {
  
  if( json == null){ return null; }
  
  return new Question({
    id: json.id,
    pointId: json.pointId,
    questionType: json.question_type,
    content: json.content,
    answer: json.answer,
    rightAnswerId: json.right_answer_id,
    answers: json.answers.map( (json_answer) => { return Answer.fromApiJson(json_answer) } ),
  });
}

export {Question}