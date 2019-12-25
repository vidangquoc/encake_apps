import React, { Fragment } from 'react'
import {PointExample} from './point-example';
import {PressableText} from './pressable-text';
import {AssertingQuestionSetter} from './asserting-question-setter';
import {ReviewStage} from './review-stage';
import {reviewSkillStyle as skillStyle} from './review-skill.style';
import {Point} from '../../../models/point';
import {Example} from '../../../models/example';
import {View} from 'react-native';
import {TextNormal} from '../../common/app-texts';
import {Icon} from 'react-native-elements';
import {Colors} from '../../styles/colors';

interface ReviewSkillSentenceListenAndRepeatProps{
  stage: ReviewStage;
  point: Point;
  showReminding: boolean;
  firstListening: boolean;
  onExamplePress: (word: string) => void;
  onFirstListeningPress: () => void;
  onAssertingQuestionSet: (question: string) => void;
}

export const ReviewSkillSentenceListenAndRepeat: React.FC<ReviewSkillSentenceListenAndRepeatProps> = ({
  stage,
  point,
  showReminding,
  firstListening,
  onExamplePress,
  onFirstListeningPress,
  onAssertingQuestionSet
}) => {
  
  const mainExample = point.mainExample || {} as Example;

  return (

<Fragment>
  { stage === 'asking' &&
    <Fragment>
      { !showReminding && 
        <Fragment>
          <View style={[skillStyle.section, skillStyle.title]}>
            <TextNormal>Lắng nghe và lập lại</TextNormal>
          </View>
          <View style={skillStyle.section}>
            {firstListening && 
              <View>
                <Icon name='play-circle-filled' color={Colors.primary} size={50} onPress={onFirstListeningPress} />
              </View>
            }
          </View>
        </Fragment>
      }
      { showReminding && 
        <View style={skillStyle.section} >
          <PointExample point={point} onExamplePress={onExamplePress} />
        </View>
      }
    </Fragment>
  }

  <AssertingQuestionSetter question='Bạn nghe đúng không?' onAssertingQuestionSet={onAssertingQuestionSet} />
  { stage === 'asserting' &&
    <Fragment>
      <View style={[skillStyle.section, skillStyle.title]} >
        <TextNormal>Đáp án</TextNormal>
      </View>
      <View style={skillStyle.section} >
        <PressableText text={mainExample.content} onWordPress={onExamplePress} />
      </View>
    </Fragment>
  }
  
</Fragment>

    );
}