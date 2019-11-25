import React from 'react'
import PropTypes from 'prop-types'
import ReviewSkillInterpret from './review-skill-interpret'
import ReviewSkillReverseInterpret from './review-skill-reverse-interpret'
import ReviewSkillGrammar from './review-skill-grammar'
import ReviewSkillSentenceDictate from './review-skill-sentence-dictate'
import ReviewSkillSentencListenAndRepeat from './review-skill-listen-and-repeat'
import {OnScreenActionButtonsOnSkillHoc as OnScreenActionButtonsOnSkill} from './on-screen-action-buttons-on-skill'
import {IonRow} from '@ionic/react';

function ReviewPane(props){
  
    const reviewedSkill = props.point.reviewedSkill;
    
    return (
<IonRow className='full-height ion-justify-content-center ion-align-items-center'>
  <div id="review-pane" >
    {reviewedSkill === 'interpret' ? (
      <ReviewSkillInterpret {...props} />
    ) : reviewedSkill === 'interpret_reverse' ? (
      <ReviewSkillReverseInterpret {...this.props} />
    ): reviewedSkill === 'grammar' ? (
      <ReviewSkillGrammar {...props} />
    ) : reviewedSkill === 'sentence_dictate' ? (
      <ReviewSkillSentenceDictate {...props} />
    ) : reviewedSkill === 'sentence_listen_and_repeat' ? (
      <ReviewSkillSentencListenAndRepeat {...props} />
    ) : null}
    <div id='on-screen-action-buttons'>
      <OnScreenActionButtonsOnSkill {...props} />
    </div>
  </div>
</IonRow>
    );
}

ReviewPane.propTypes = {
  stage: PropTypes.string.isRequired,
  showExample: PropTypes.bool.isRequired,
  showReminding: PropTypes.bool.isRequired,
  firstListening: PropTypes.bool.isRequired,
  point: PropTypes.object.isRequired,
  pointTypes: PropTypes.object.isRequired,
  onExampleClick: PropTypes.func.isRequired,
  onActionButtonOnSkillClick: PropTypes.func.isRequired,
  onFirstListeningClick: PropTypes.func.isRequired,
  onAssertingQuestionSet: PropTypes.func.isRequired,
}

export default ReviewPane;
export {ReviewPane};
