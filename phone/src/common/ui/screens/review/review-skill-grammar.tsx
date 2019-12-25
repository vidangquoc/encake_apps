import React, {Fragment} from 'react'
import {InsertBlankToQuestion} from './insert-blank-to-question';
import {AssertingQuestionSetter} from './asserting-question-setter';
import {AnswerList} from './answer-list';
import {ReviewStage} from './review-stage';
import {Point} from '../../../models/point';
import {Question} from '../../../models/question';
import { View, StyleSheet } from 'react-native';
import {reviewSkillStyle as skillStyle} from './review-skill.style';
import {TextNormal} from '../../common/app-texts';

interface ReviewSkillGrammarProps{
  stage: ReviewStage;
  point: Point;
  showReminding: boolean;
  onAssertingQuestionSet: (question: string) => void;
}

export const ReviewSkillGrammar: React.FC<ReviewSkillGrammarProps> = ({
  stage,
  point,
  showReminding,
  onAssertingQuestionSet
}) => {
  
  const question = point.question || {} as Question;
  const questionType = question.questionType;
  const answers = question.answers;

  return (

<Fragment>
  {stage === 'asking' &&
    <Fragment>
      <View style={[skillStyle.section, skillStyle.title]}>
        {question.questionType === 'choosing' &&
          <TextNormal>
            Đoán câu trả lời đúng
          </TextNormal>
        }
        {question.questionType === 'filling_in_right_form' &&
          <TextNormal>
            Đoán dạng đúng của từ trong ngoặc
          </TextNormal>
        }
        {question.questionType === 'filling_in' &&
          <TextNormal>
            Đoán từ thích hợp trong ô trống
          </TextNormal>
        }
      </View>
      <View style={[skillStyle.section, style.grammarQuestion]}>
        <Fragment>
          <View style={{marginBottom: 5}}>
            <InsertBlankToQuestion question={question.content} answer={questionType !== 'choosing' && showReminding ? question.answer : ''} />
          </View>
          {question.questionType === 'choosing' &&
            <AnswerList answers={answers} rightAnswerId={ showReminding ? question.rightAnswerId : -1} />
          }
        </Fragment>
      </View>
    </Fragment>
  }

  <AssertingQuestionSetter question={'Bạn đoán đúng không?'} onAssertingQuestionSet={onAssertingQuestionSet} />
  {stage === 'asserting' &&
    <Fragment>
      <View style={[skillStyle.section, skillStyle.title]} >
        <TextNormal>Đáp án</TextNormal>
      </View>
      <View style={[skillStyle.section, style.grammarQuestion]} >
        <View>
          <View style={{marginBottom: 5}}>
            <InsertBlankToQuestion question={question.content} answer={questionType !== 'choosing' ? question.answer : ''} />
          </View>
          {questionType === 'choosing' &&
            <AnswerList answers={answers} rightAnswerId={question.rightAnswerId} />
          }
        </View>
      </View>
    </Fragment>
  }
</Fragment>
    );
  }

  const style = StyleSheet.create({
    grammarQuestion: {

    }    
  })