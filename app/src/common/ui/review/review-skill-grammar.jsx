import React from 'react'
import PropTypes from 'prop-types';
import InsertBlankToQuestion from './insert-blank-to-question';
import AssertingQuestionSetter from './asserting-question-setter';
import AnswerList from './answer-list';

export default function ReviewSkillGrammar(props){
  
  const stage = props.stage;
  const point = props.point;
  const showReminding = props.showReminding;
  const question = point.question;
  const questionType = question.questionType;
  const answers = question.answers;

  return (

<div>
  {stage === 'asking' &&
    <div>
      <div className="section review_title">
        {question.questionType === 'choosing' &&
          <span>
            Đoán câu trả lời đúng
          </span>
        }
        {question.questionType === 'filling_in_right_form' &&
          <span>
            Đoán dạng đúng của từ trong ngoặc
          </span>
        }
        {question.questionType === 'filling_in' &&
          <span>
            Đoán từ thích hợp trong ô trống
          </span>
        }
      </div>
      <div className="section grammar_question">
        <div>
          <div style={{marginBottom: '1em'}}>
            <InsertBlankToQuestion question={question.content} answer={questionType !== 'choosing' && showReminding ? question.answer : ''} />
          </div>
          {question.questionType === 'choosing' &&
            <AnswerList answers={answers} rightAnswerId={ showReminding ? question.rightAnswerId : -1} />
          }
        </div>
      </div>
    </div>
  }

  <AssertingQuestionSetter question={'Bạn đoán đúng không?'} onAssertingQuestionSet={props.onAssertingQuestionSet} />
  {stage === 'asserting' &&
    <div>
      <div className="section review_title">
        Đáp án
      </div>
      <div className="section grammar_question">
        <div>
          <div style={{marginBottom: '1em'}}>
            <InsertBlankToQuestion question={question.content} answer={questionType !== 'choosing' ? question.answer : ''} />
          </div>
          {questionType === 'choosing' &&
            <AnswerList answers={answers} rightAnswerId={question.rightAnswerId} />
          }
        </div>
      </div>
    </div>
  }
</div>
    );
  }

ReviewSkillGrammar.propTypes = {
  stage: PropTypes.string.isRequired,
  point: PropTypes.object.isRequired,
  showReminding: PropTypes.bool.isRequired,
  onAssertingQuestionSet: PropTypes.func.isRequired,
}