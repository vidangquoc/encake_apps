import React from 'react'
import {ReviewSkillInterpret} from './review-skill-interpret'
import {ReviewSkillReverseInterpret} from './review-skill-reverse-interpret'
import {ReviewSkillGrammar} from './review-skill-grammar'
import {ReviewSkillSentenceDictate} from './review-skill-sentence-dictate'
import {ReviewSkillSentenceListenAndRepeat} from './review-skill-listen-and-repeat'
import {ActionButtonsOnSkillOnScreen} from './action-buttons-on-skill-on-screen'
import { View, StyleSheet} from 'react-native'
import {ReviewStage} from './review-stage';
import { Point } from '../../../models/point'
import {activeActionButtonCalculator} from './active-action-button-calculator';

interface ReviewPaneProps{
  stage: ReviewStage;
  showExample: boolean;
  showReminding: boolean;
  firstListening: boolean;
  point: Point;
  pointTypes: any;
  onExamplePress: (word: string) => void;
  onActionButtonOnSkillPress: (buttonName: string) => void;
  onFirstListeningPress: () => void;
  onAssertingQuestionSet: (question: string) => void;
}

/*
stage,
  showExample,
  showReminding,
  firstListening,
  point,
  pointTypes: any;
  onExamplePress: (word: string) => void;
  onActionButtonOnSkillPress: (buttonName: string) => void;
  onFirstListeningPress: () => void;
  onAssertingQuestionSet: (question: string) => void;
*/

export const ReviewPane: React.FC<ReviewPaneProps> = (props) => {
  
    const reviewedSkill = props.point.reviewedSkill;
    
    return (
<View style={style.container}>
  <View style={style.reviewPane} >
    {reviewedSkill === 'interpret' ? (
      <ReviewSkillInterpret {...props} />
    ) : reviewedSkill === 'interpret_reverse' ? (
      <ReviewSkillReverseInterpret {...this.props} />
    ): reviewedSkill === 'grammar' ? (
      <ReviewSkillGrammar {...props} />
    ) : reviewedSkill === 'sentence_dictate' ? (
      <ReviewSkillSentenceDictate {...props} />
    ) : reviewedSkill === 'sentence_listen_and_repeat' ? (
      <ReviewSkillSentenceListenAndRepeat {...props} />
    ) : null}
    <View style={style.onScreenActionButtons}>
      <ActionButtonsOnSkillOnScreen {...props} activeButtons={activeActionButtonCalculator({
        point: props.point,
        stage: props.stage,
        showReminding: props.showReminding,
        firstListening: props.firstListening,
      })} />
    </View>
  </View>
</View>
    );
}

const style = StyleSheet.create({
  container: {
    height: '100%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },
  reviewPane: {

  },
  onScreenActionButtons:{

  }
})