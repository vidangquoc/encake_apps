import {Answer} from './answer';

class Question{
  id: number;
  pointId: number;
  questionType: string;
  content: string;
  answer: Answer;
  answers: Answer[];
  rightAnswerId: number;

  static fromApiJson(json): Question{
  
    if( json == null){ return null; }
    
    const jsonAnswers = json.answers || [];

    const q = new Question();
    q.id = json.id,
    q.pointId = json.pointId;
    q.questionType = json.question_type;
    q.content = json.content;
    q.answer = json.answer;
    q.rightAnswerId = json.right_answer_id;
    q.answers = jsonAnswers.map( (jsonAnswer) => { return Answer.fromApiJson(jsonAnswer) } );
    
    return q;
  }
}

export {Question}