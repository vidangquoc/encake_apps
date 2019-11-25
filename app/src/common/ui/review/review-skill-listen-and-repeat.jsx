import React from 'react'
import PropTypes from 'prop-types';
import PointExample from './point-example';
import ClickableText from './clickable-text';
import AssertingQuestionSetter from './asserting-question-setter';
import {play} from 'ionicons/icons';
import {IonIcon} from '@ionic/react';

export default function ReviewSkillListenAndRepeat(props){
  
  const stage = props.stage;
  const point = props.point;
  const mainExample = point.mainExample || {};
  const showReminding = props.showReminding;
  const firstListening = props.firstListening;

  return (

<div>
  { stage === 'asking' &&
    <div>
      { !showReminding && 
        <div>
          <div className="section review_title">
            Lắng nghe và lập lại
          </div>
          <div className="section">
            {firstListening && 
              <div id="first_listening">
                <IonIcon icon={play} onClick={props.onFirstListeningClick} color='primary' />
              </div>
            }
          </div>
        </div>
      }
      { showReminding && 
        <div className="section" >
          <PointExample point={props.point} onExampleClick={props.onExampleClick} />
        </div>
      }
    </div>
  }

  <AssertingQuestionSetter question={'Bạn nghe đúng không?'} onAssertingQuestionSet={props.onAssertingQuestionSet} />
  { stage === 'asserting' &&
    <div>
      <div className="section review_title">
        Đáp án
      </div>
      <div className="section">
        <ClickableText text={mainExample.content} onTextClick={props.onExampleClick} />
      </div>
    </div>
  }
  
</div>

    );
}

ReviewSkillListenAndRepeat.propTypes = {
  stage: PropTypes.string.isRequired,
  point: PropTypes.object.isRequired,
  showReminding: PropTypes.bool.isRequired,
  firstListening: PropTypes.bool.isRequired,
  trackedData: PropTypes.object.isRequired,
  onExampleClick: PropTypes.func.isRequired,
  onFirstListeningClick: PropTypes.func.isRequired,
  onAssertingQuestionSet: PropTypes.func.isRequired,
}

export{ReviewSkillListenAndRepeat}