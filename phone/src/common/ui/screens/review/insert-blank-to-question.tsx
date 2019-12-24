import React, { Fragment } from 'react';
import {View, StyleSheet, Text, TextStyle} from 'react-native';
import {TextNormal, Spaces, TextBig1} from '../../common/app-texts';
import {Colors} from '../../styles/colors';
import { FontSizes } from '../../styles/font-sizes';

interface InsertBlankToQuestionProps{
  question: string;
  answer: string;
}

export const InsertBlankToQuestion: React.FC<InsertBlankToQuestionProps> = ({question, answer = ''}) => {

  const splits = question.split(/(\{...\})/g);
    
  return (
    <TextNormal>
      {splits.map( (split, index) => {
        if( split === '{...}' ){
          const plank = (answer === '' ? <Spaces number={10} /> : answer );
          const plankStyle = {
            fontSize: FontSizes.normal,
            textDecorationLine: 'underline',
            //textDecorationStyle: "solid",
            //textDecorationColor: Colors.dark,
            color: Colors.secondary,
          } as TextStyle;
          return <TextNormal key={index} style={plankStyle}>{plank}</TextNormal>
        }else{
        return <Fragment key={index}>{split}</Fragment>
        }
      })}
    </TextNormal>
  );
}