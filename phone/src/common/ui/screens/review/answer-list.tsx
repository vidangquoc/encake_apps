import React from 'react';
import {Answer} from '../../../models/answer';
import {View, StyleSheet} from 'react-native';
import {TextNormal} from '../../common/app-texts';
import {Colors} from '../../styles/colors';

interface AnswerListProps{
  answers: Answer[];
  rightAnswerId: number;
}

export const AnswerList: React.FC<AnswerListProps> = ({
  answers = [],
  rightAnswerId = 0,
}) => {
  return(
    <View style={style.answerList}>
      {answers.map( (answer, index)=> {
        const answerStyle: any[] = [style.answer];
        if(answer.id === rightAnswerId){
          answerStyle.push(style.rightAnswer)
        }
        if(index === answers.length - 1){
          answerStyle.push(style.lastAnswer);
        }
        return (
          <View key={answer.id} style={answerStyle} >
            <TextNormal>{index +1}. {answer.content}</TextNormal>
          </View>
        )
      })}
    </View>
  );
}

const style = StyleSheet.create({
  answerList: {
    borderWidth: 1,
    borderColor: Colors.light,
    borderRadius: 10,
  },
  answer: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light
  },
  rightAnswer: {
    backgroundColor: Colors.success,
  },
  lastAnswer: {
    borderBottomWidth: 0,
  }
})