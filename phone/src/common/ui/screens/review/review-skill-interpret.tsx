import React, { Fragment, useEffect, useState } from 'react'
import {PointExample} from './point-example';
import {DecoratedPointContent} from './decorated-point-content';
import {IllustratingImageSlider} from './illustrating-image-slider/illustrating-image-slider';
import {IllustratingImage} from './illustrating-image-slider/illustrating-image';
import {AssertingQuestionSetter} from './asserting-question-setter';
import {Point} from '../../../models/point';
import {Example} from '../../../models/example';
import {View, StyleSheet} from 'react-native';
import {TextNormal, TextSmall1} from '../../common/app-texts';

type ReviewStage = 'asking' | 'asserting' | 'reinforcing';

interface ReviewSkillInterpretProps{
  stage: ReviewStage;
  showExample: boolean;
  showReminding: boolean;
  point: Point;
  pointTypes: any;
  onExamplePress: (word: string) => void;
  onAssertingQuestionSet: (question: string) => void;
}

export const ReviewSkillInterpret:React.FC<ReviewSkillInterpretProps> = ({
  stage,
  showExample,
  showReminding,
  point,
  pointTypes,
  onExamplePress,
  onAssertingQuestionSet
}) => {
  
  const mainExample = point.mainExample || {} as Example;
  const [imageContainerSize, setImageContainerSize] = useState(200);

  function countPointSyllables(point){
    if(point.pointType === 'exp')
    {
      return 1
    }
    else
    {
      var word = point.content;
      word = word.toLowerCase();                                     
      word = word.replace(/(?:[^laeiouy]|[^laeiouy]e)$/, '');   
      word = word.replace(/^y/, '');                                 
      
      var syl = word.match(/[aeiouy]{1,2}/g);
      if(syl)
      {
          return syl.length;
      }

      return 1;
    }
  }

  return (
    <Fragment>
      {stage === 'asking' &&
        <Fragment>
          {!showReminding && 
            <Fragment>
              <View style={[style.section, style.title]} >
                {point.pointType !== 'exp' && 
                  <TextNormal>Đọc lớn và nhẩm nghĩa từ này</TextNormal>
                }
                {point.pointType === 'exp' &&
                  <TextNormal>Đọc lớn và nhẩm nghĩa thành ngữ này</TextNormal>
                }
              </View>
              <View style={[style.section, style.content]}>
                <TextNormal>
                  <DecoratedPointContent splitContent={point.splitContent || point.content}/>
                  {pointTypes[point.pointType] && 
                    <TextNormal style={[style.pointType, style.emphasizedText]} >
                      &nbsp; ({pointTypes[point.pointType]})
                    </TextNormal>
                  }
                </TextNormal>
                {!!mainExample.content && 
                  <View>
                    <TextNormal>{mainExample.content}</TextNormal>
                  </View>
                }
              </View>
            </Fragment>
          }
          {!!showReminding &&
            <View style={[style.section, style.content]}>
              <PointExample point={point} onExamplePress={onExamplePress} />
            </View>
          }
        </Fragment>
      }

      <AssertingQuestionSetter question={'Bạn nhớ đúng phát âm và nghĩa?'} onAssertingQuestionSet={onAssertingQuestionSet} />
      {stage === 'asserting' &&
        <Fragment>
          { ! showExample &&  
            <Fragment>
              <View style={style.title}>
                <TextNormal>Đáp án</TextNormal>
              </View>
              {point.images && point.images.length > 0 && (
                <View style={style.illustratingImageSection} onLayout={(event) => {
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
              )}
              <View style={[style.pointMeaningSection, style.content]} >
                  {!!point.pronunciation && 
                    <TextNormal style={style.pronunciation} >/{point.pronunciation}/&nbsp;</TextNormal>
                  }
                  <TextNormal style={style.meaning} >{point.meaning}</TextNormal>
              </View>
            </Fragment>
          }
          {!!showExample &&
            <PointExample point={point} onExamplePress={onExamplePress} />
          }
        </Fragment>
      }
      {stage === 'reinforcing' &&
        <View>
          <View style={[style.section, style.title]}>
            <span>Đọc lớn {countPointSyllables(point) <= 2 ? 3 : 5} lần</span>
          </View>
          <View style={[style.section, style.content]}>
            <DecoratedPointContent splitContent={point.splitContent || point.content}/>
            {!!point.pronunciation && 
              <View>
                <TextSmall1 style={style.pronunciation} >/{point.pronunciation}/&nbsp;</TextSmall1>
              </View>
            }
          </View>
        </View>
      }
    </Fragment>
  );
}

const style = StyleSheet.create({
  section: {
  },
  content: {
    padding: 14
  },
  title: {
    backgroundColor: '#d9edf7'
  },
  emphasizedText: {
    fontStyle: 'italic'
  },
  pointType: {

  },
  illustratingImageSection: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 300,
    minHeight: 300,
  },
  pointMeaningSection: {

  },
  pronunciation: {

  },
  meaning: {

  }
})