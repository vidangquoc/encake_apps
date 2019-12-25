import React, { Fragment } from 'react'
import {PointExample} from './point-example';
import {PressableText} from './pressable-text';
import {ReviewStage} from './review-stage';
import {Point} from '../../../models/point';
import {Example} from '../../../models/example';
import { View } from 'react-native';
import {reviewSkillStyle as skillStyle} from './review-skill.style';
import { TextNormal } from '../../common/app-texts';

interface ReviewSkillSentenceDictateProps{
  stage: ReviewStage;
  point: Point;
  showReminding: boolean;
  onExamplePress: (word: string) => void;
}

export const ReviewSkillSentenceDictate: React.FC<ReviewSkillSentenceDictateProps> = ({
  stage,
  point,
  showReminding,
  onExamplePress
}) => {

  const mainExample = point.mainExample || {} as Example;

  return (
<Fragment>
  { !showReminding && 
    <Fragment>
      <View style={[skillStyle.section, skillStyle.title]} >
        <TextNormal>Đọc lớn câu sau</TextNormal>
      </View>
      <View style={[skillStyle.section, skillStyle.content]} >
        <PressableText text={mainExample.content} onWordPress={onExamplePress} /> 
      </View>
    </Fragment>
  }
  
  { showReminding && 
    <View style={[skillStyle.section, skillStyle.content]} >
      <PointExample point={point} onExamplePress={onExamplePress} />
    </View>
  }
</Fragment>
    );
}