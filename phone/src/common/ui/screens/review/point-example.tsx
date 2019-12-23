import React, {Fragment} from 'react';
import {Point} from '../../../models/point';
import {DecoratedPointContent} from './decorated-point-content';
import {PressableText} from './pressable-text';
import {TextNormal} from '../../common/app-texts';
import {View, Text, StyleSheet} from 'react-native';

interface PointExampleProps{
  point: Point;
  onExamplePress: (text: string) => void;
}

export const PointExample: React.FC<PointExampleProps> = ({point, onExamplePress}) => {
  
  return (
    <View>
      <View style={style.part}>
        <TextNormal>
          <DecoratedPointContent splitContent={point.splitContent || point.content}/>
          {point.pronunciation && <TextNormal> /{point.pronunciation}</TextNormal>}
          / {point.meaning}
        </TextNormal>
      </View>
      {!!point.mainExample &&
        <Fragment>
          <View style={style.part}>
            <PressableText text={point.mainExample.content} onWordPress={onExamplePress} />
          </View>
          <View style={style.part} >
            <Text style={style.exampleMeaning}>
              {point.mainExample.meaning}
            </Text>
          </View>
        </Fragment>
      }
    </View>
  );
}

const style = StyleSheet.create({
  exampleMeaning: {
    fontStyle: 'italic'
  },
  part: {
    paddingTop: 5
  }
});