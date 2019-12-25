import React, { Fragment, useState } from 'react';
import {DecoratedPointContent} from './decorated-point-content';
import {AssertingQuestionSetter} from './asserting-question-setter';
import {PointExample} from './point-example';
import {ReviewStage} from './review-stage';
import {Point} from '../../../models/point';
import {reviewSkillStyle as skillStyle} from './review-skill.style';
import { View } from 'react-native';
import { TextNormal, TextSmall2, TextSmall } from '../../common/app-texts';
import {IllustratingImageSlider} from './illustrating-image-slider/illustrating-image-slider';
import {IllustratingImage} from './illustrating-image-slider/illustrating-image';

interface ReviewSkillReverseInterpretProps{
  stage: ReviewStage;
  showExample: boolean;
  showReminding: boolean;
  point: Point;
  pointTypes: any;
  onExamplePress: (word: string) => void;
  onAssertingQuestionSet: (question: string) => void;
}

export const ReviewSkillReverseInterpret: React.FC<ReviewSkillReverseInterpretProps> = ({
  stage,
  showExample,
  showReminding,
  point,
  pointTypes,
  onExamplePress,
  onAssertingQuestionSet
}) => {

  const [imageContainerSize, setImageContainerSize] = useState(200);
  
  return (
      
<Fragment>
  {stage === 'asking' && 
    <Fragment>
      { ! showReminding &&
        <Fragment>
          <View style={[skillStyle.section, skillStyle.title]}>
            <TextNormal>Đọc lớn từ tiếng Anh của</TextNormal>
          </View>
          {point.images && point.images.length > 0 && (
            <View style={skillStyle.illustratingImageSection} onLayout={(event) => {
              const width = event.nativeEvent.layout.width;
              const height = event.nativeEvent.layout.height; 
              setImageContainerSize(width < height ? width : height);
            }}>
              <View style={{width: imageContainerSize, height: imageContainerSize}} >
                <IllustratingImageSlider images={point.images.map( (pointImage) => {
                  const iImage: IllustratingImage = {
                    small: {uri: pointImage.smallUrl},
                    medium: {uri: pointImage.mediumUrl},
                    big: {uri: pointImage.bigUrl}
                  }
                  return iImage;
                })} />
                </View>
            </View>
            )
          }
          <View style={[skillStyle.section, skillStyle.content]}>
            <TextNormal>{point.meaning}
              {!!pointTypes[point.pointType] && 
                <TextSmall style={[skillStyle.pointType, skillStyle.emphasizedText]}>
                  &nbsp; ({pointTypes[point.pointType]})
                </TextSmall>
              }
            </TextNormal>
          </View>
        </Fragment>
      }
      {!!showReminding &&
        <View style={[skillStyle.section, skillStyle.content]}>
          {!!point.pronunciation &&
            <TextNormal>{point.pronunciation}</TextNormal>
          }
          <View><DecoratedPointContent splitContent={point.splitContent || point.content}/></View>
        </View>
      }
    </Fragment>
  }

  <AssertingQuestionSetter question={'Bạn nhớ đúng phát âm và từ?'} onAssertingQuestionSet={onAssertingQuestionSet} />
  {stage === 'asserting' &&
    <Fragment>
      { ! showExample &&  
        <Fragment>
          <View style={skillStyle.title}>
            <TextNormal>Đáp án</TextNormal>
          </View>
          <View style={[skillStyle.section, skillStyle.content]} >
            {point.pronunciation &&
              <View>
                <TextNormal>{point.pronunciation}</TextNormal>
              </View>
            }
            <View><DecoratedPointContent splitContent={point.splitContent || point.content}/></View>            
          </View>
        </Fragment>
      }
      { !!showExample && !!point.mainExample &&
        <PointExample point={point} onExamplePress={onExamplePress} />
      }
    </Fragment>
  }

</Fragment>
  );
}